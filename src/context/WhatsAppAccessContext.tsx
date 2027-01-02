import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { getSupabase } from '@/lib/supabase';
import { trackWhatsAppGroupClick } from '@/lib/pixel';

const TOKEN_KEY = 'lfwl_access_token';

type RegistrationError =
  | 'duplicate_email'
  | 'invalid_email'
  | 'invalid_name'
  | 'invalid_phone'
  | 'configuration'
  | 'generic';

interface WhatsAppAccessValue {
  registered: boolean;
  registering: boolean;
  groupUrl: string | null;
  groupUrlLoading: boolean;
  error: RegistrationError | null;
  register: (fullName: string, email: string, phone: string) => Promise<boolean>;
  recoverAccess: (email: string, phone: string) => Promise<boolean>;
  openWhatsAppGroup: (targetWindow?: Window | null) => Promise<boolean>;
  clearError: () => void;
}

// Fallback keeps the page rendering (CTAs scroll to the registration form)
// if a stale hot-reload ever serves this context module twice, instead of
// crashing the whole tree.
const defaultValue: WhatsAppAccessValue = {
  registered: false,
  registering: false,
  groupUrl: null,
  groupUrlLoading: false,
  error: null,
  register: async () => false,
  recoverAccess: async () => false,
  openWhatsAppGroup: async () => false,
  clearError: () => {},
};

const WhatsAppAccessContext = createContext<WhatsAppAccessValue>(defaultValue);

function mapError(message: string | undefined): RegistrationError {
  switch (message) {
    case 'duplicate_email':
      return 'duplicate_email';
    case 'invalid_email':
      return 'invalid_email';
    case 'invalid_name':
      return 'invalid_name';
    case 'invalid_phone':
      return 'invalid_phone';
    case 'configuration_missing':
      return 'configuration';
    default:
      return 'generic';
  }
}

function readStoredToken(): string | null {
  try {
    const token = sessionStorage.getItem(TOKEN_KEY);
    return token && /^[0-9a-f]{64}$/.test(token) ? token : null;
  } catch {
    return null;
  }
}

function storeToken(token: string) {
  try {
    sessionStorage.setItem(TOKEN_KEY, token);
  } catch {
    // private browsing may block storage; the in-memory state still works
  }
}

export function WhatsAppAccessProvider({ children }: { children: ReactNode }) {
  const [registered, setRegistered] = useState(false);
  const [registering, setRegistering] = useState(false);
  const [groupUrl, setGroupUrl] = useState<string | null>(null);
  const [groupUrlLoading, setGroupUrlLoading] = useState(false);
  const [error, setError] = useState<RegistrationError | null>(null);

  // Refs mirror the state so a submit handler that already holds this
  // callback (e.g. one mid-flight in the one-click registration flow) does
  // not read a stale "registered" or "groupUrlLoading" closure value.
  const registeredRef = useRef(false);
  const groupUrlLoadingRef = useRef(false);

  // Restore a verified registration from this browser session without
  // trusting client state alone: the token is re-verified by the server
  // the moment the group link is requested.
  useEffect(() => {
    if (readStoredToken()) {
      registeredRef.current = true;
      setRegistered(true);
    }
  }, []);

  const register = useCallback(
    async (fullName: string, email: string, phone: string): Promise<boolean> => {
      setRegistering(true);
      setError(null);
      try {
        const supabase = getSupabase();
        if (!supabase) {
          setError('configuration');
          return false;
        }

        const { data, error: rpcError } = await supabase.rpc(
          'register_french_course_student',
          {
            p_full_name: fullName,
            p_email: email,
            p_phone_number: phone,
          },
        );

        if (rpcError) {
          setError(mapError(rpcError.message));
          return false;
        }

        const result = Array.isArray(data) ? data[0] : data;
        const token: string | undefined = result?.access_token;
        if (!token) {
          setError('generic');
          return false;
        }

        storeToken(token);
        registeredRef.current = true;
        setRegistered(true);
        return true;
      } catch {
        setError('generic');
        return false;
      } finally {
        setRegistering(false);
      }
    },
    [],
  );

  const recoverAccess = useCallback(
    async (email: string, phone: string): Promise<boolean> => {
      setRegistering(true);
      setError(null);
      try {
        const supabase = getSupabase();
        if (!supabase) {
          setError('configuration');
          return false;
        }

        const { data, error: rpcError } = await supabase.rpc(
          'recover_french_course_access',
          {
            p_email: email,
            p_phone_number: phone,
          },
        );

        if (rpcError || typeof data !== 'string' || !data) {
          setError(rpcError ? mapError(rpcError.message) : 'generic');
          return false;
        }

        storeToken(data);
        registeredRef.current = true;
        setRegistered(true);
        return true;
      } catch {
        setError('generic');
        return false;
      } finally {
        setRegistering(false);
      }
    },
    [],
  );

  const openWhatsAppGroup = useCallback(async (targetWindow?: Window | null): Promise<boolean> => {
    if (!registeredRef.current || groupUrlLoadingRef.current) return false;
    groupUrlLoadingRef.current = true;
    setGroupUrlLoading(true);
    try {
      const token = readStoredToken();
      if (!token) {
        registeredRef.current = false;
        setRegistered(false);
        targetWindow?.close();
        return false;
      }

      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/whatsapp-access`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({ token }),
        },
      );

      if (!response.ok) {
        registeredRef.current = false;
        setRegistered(false);
        setError('generic');
        targetWindow?.close();
        return false;
      }

      const payload: { groupUrl?: unknown } = await response.json().catch(() => ({}));
      const url = typeof payload.groupUrl === 'string' ? payload.groupUrl : null;
      if (!url || !url.startsWith('https://chat.whatsapp.com/')) {
        registeredRef.current = false;
        setRegistered(false);
        setError('generic');
        targetWindow?.close();
        return false;
      }

      setGroupUrl(url);
      trackWhatsAppGroupClick();
      if (targetWindow) {
        targetWindow.location.href = url;
      } else {
        const openedWindow = window.open(url, '_blank', 'noopener,noreferrer');
        if (!openedWindow) {
          window.location.assign(url);
        }
      }
      return true;
    } catch {
      setError('generic');
      targetWindow?.close();
      return false;
    } finally {
      groupUrlLoadingRef.current = false;
      setGroupUrlLoading(false);
    }
  }, []);

  const value = useMemo<WhatsAppAccessValue>(
    () => ({
      registered,
      registering,
      groupUrl,
      groupUrlLoading,
      error,
      register,
      recoverAccess,
      openWhatsAppGroup,
      clearError: () => setError(null),
    }),
    [registered, registering, groupUrl, groupUrlLoading, error, register, recoverAccess, openWhatsAppGroup],
  );

  return (
    <WhatsAppAccessContext.Provider value={value}>
      {children}
    </WhatsAppAccessContext.Provider>
  );
}

export function useWhatsAppAccess(): WhatsAppAccessValue {
  return useContext(WhatsAppAccessContext);
}
