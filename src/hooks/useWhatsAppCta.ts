import { useCallback } from 'react';
import { useWhatsAppAccess } from '@/context/WhatsAppAccessContext';

export function useWhatsAppCta() {
  const { registered, openWhatsAppGroup } = useWhatsAppAccess();

  const handleWhatsAppCta = useCallback(() => {
    if (registered) {
      void openWhatsAppGroup();
      return;
    }
    document
      .getElementById('register')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [registered, openWhatsAppGroup]);

  return { registered, handleWhatsAppCta };
}
