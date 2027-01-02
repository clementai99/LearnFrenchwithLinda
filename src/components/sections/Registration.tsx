import { useState, type FormEvent } from 'react';
import { AlertCircle, CalendarDays, CheckCircle2, Loader2, Lock, MessageCircle, RotateCcw } from 'lucide-react';
import { useWhatsAppAccess } from '@/context/WhatsAppAccessContext';
import { trackLead, trackCompleteRegistration } from '@/lib/pixel';
import { useWhatsAppCta } from '@/hooks/useWhatsAppCta';
import { WhatsappIcon } from '@/components/WhatsAppCta';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[0-9+()\- .]{7,20}$/;

interface FieldErrors {
  fullName?: string;
  email?: string;
  phone?: string;
}

export function Registration() {
  const { registered, registering, groupUrlLoading, error, register, recoverAccess, openWhatsAppGroup, clearError } = useWhatsAppAccess();
  const { handleWhatsAppCta } = useWhatsAppCta();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [showRecovery, setShowRecovery] = useState(false);

  const validate = (): boolean => {
    const errors: FieldErrors = {};
    if (fullName.trim().length < 2 || fullName.trim().length > 100) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!PHONE_PATTERN.test(phone.trim()) || phone.replace(/[^0-9]/g, '') === '') {
      errors.phone = 'Please enter a valid phone number.';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    clearError();
    if (registering) return;
    if (!validate()) return;

    // The blank window must be opened synchronously inside the click
    // gesture; opening it after the awaited database call is blocked as a
    // popup on mobile browsers. It is navigated or closed once the
    // server confirms the registration.
    const pendingWindow = window.open('about:blank', '_blank');

    const success = await register(fullName.trim(), email.trim(), phone.trim());
    if (!success) {
      pendingWindow?.close();
      return;
    }

    trackLead();
    trackCompleteRegistration();
    const opened = await openWhatsAppGroup(pendingWindow);
    if (!opened) {
      pendingWindow?.close();
    }
  };

  const handleRecovery = async (e: FormEvent) => {
    e.preventDefault();
    clearError();
    if (!EMAIL_PATTERN.test(email.trim()) || !PHONE_PATTERN.test(phone.trim())) {
      setFieldErrors({
        email: EMAIL_PATTERN.test(email.trim()) ? undefined : 'Please enter a valid email address.',
        phone: PHONE_PATTERN.test(phone.trim()) ? undefined : 'Please enter a valid phone number.',
      });
      return;
    }
    await recoverAccess(email.trim(), phone.trim());
  };

  const inputClass = (hasError: boolean) =>
    `min-h-[52px] w-full rounded-xl border bg-white px-4 py-3.5 text-base text-ink placeholder:text-muted/60 transition-colors duration-200 focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-red-400 focus:border-red-400 focus:ring-red-200'
        : 'border-gold/30 focus:border-gold focus:ring-gold/25'
    }`;

  if (registered) {
    return (
      <section id="register" className="bg-gradient-to-b from-champagne/60 to-cream py-20 sm:py-24">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="rounded-3xl border border-gold/30 bg-white p-8 text-center shadow-xl shadow-gold/10 sm:p-12">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
              <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
            </span>
            <h2 className="mt-6 text-2xl font-bold uppercase tracking-wide text-ink sm:text-3xl">
              Congratulations! Your Registration Was Successful.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              You've taken the first step towards learning French with Coach
              Linda.
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Join our official WhatsApp group to receive further programme
              information and payment instructions.
            </p>
            <button
              type="button"
              onClick={() => void handleWhatsAppCta()}
              className="mt-8 inline-flex min-h-[56px] w-full items-center justify-center gap-3 rounded-full bg-whatsapp px-8 py-4 text-sm font-bold tracking-wide text-white shadow-lg shadow-whatsapp/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-whatsapp-dark hover:shadow-xl hover:shadow-whatsapp/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp-dark focus-visible:ring-offset-2 sm:w-auto"
            >
              {groupUrlLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              ) : (
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              )}
              JOIN THE OFFICIAL WHATSAPP GROUP
            </button>
            <p className="mt-6 flex items-center justify-center gap-2 text-xs text-muted">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Your access is verified securely — the group link is only released
              to registered students.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="register" className="bg-gradient-to-b from-champagne/60 to-cream py-20 sm:py-24">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <div className="text-center">
          <p className="section-label justify-center">Registration</p>
          <h2 className="text-3xl font-bold text-ink sm:text-4xl">
            Secure Your Place in the January 2027 French Class.
          </h2>
          <div className="gold-rule mt-5" />
          <p className="mt-5 text-base leading-relaxed text-muted">
            Take the first step towards developing practical French
            communication skills. Complete the registration form below to get
            started.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white px-4 py-2 text-sm font-semibold text-ink shadow-sm">
            <CalendarDays className="h-4 w-4 text-gold-dark" aria-hidden="true" />
            Starts Monday, 11 January 2027
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-10 rounded-3xl border border-gold/30 bg-white p-6 shadow-xl shadow-gold/10 sm:p-10"
        >
          <div className="space-y-5">
            <div>
              <label htmlFor="fullName" className="mb-2 block text-sm font-semibold text-ink">
                Full Name <span className="text-gold-dark" aria-hidden="true">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (fieldErrors.fullName) setFieldErrors((prev) => ({ ...prev, fullName: undefined }));
                }}
                placeholder="e.g. Adaeze Okafor"
                aria-invalid={Boolean(fieldErrors.fullName)}
                aria-describedby={fieldErrors.fullName ? 'fullName-error' : undefined}
                className={inputClass(Boolean(fieldErrors.fullName))}
              />
              {fieldErrors.fullName && (
                <p id="fullName-error" role="alert" className="mt-2 text-sm text-red-600">
                  {fieldErrors.fullName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-ink">
                Email Address <span className="text-gold-dark" aria-hidden="true">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="you@example.com"
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                className={inputClass(Boolean(fieldErrors.email))}
              />
              {fieldErrors.email && (
                <p id="email-error" role="alert" className="mt-2 text-sm text-red-600">
                  {fieldErrors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-ink">
                Phone Number <span className="text-gold-dark" aria-hidden="true">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (fieldErrors.phone) setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                placeholder="e.g. 0801 234 5678"
                aria-invalid={Boolean(fieldErrors.phone)}
                aria-describedby={fieldErrors.phone ? 'phone-error' : undefined}
                className={inputClass(Boolean(fieldErrors.phone))}
              />
              {fieldErrors.phone && (
                <p id="phone-error" role="alert" className="mt-2 text-sm text-red-600">
                  {fieldErrors.phone}
                </p>
              )}
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4"
            >
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
              <div className="text-sm leading-relaxed text-red-700">
                <p>
                  {error === 'duplicate_email'
                    ? 'This email address has already been registered. If you registered recently, use the “I already registered” option below with the same email and phone number to regain your WhatsApp group access.'
                    : error === 'invalid_email'
                      ? 'Your email address could not be verified. Please check it and try again.'
                      : error === 'invalid_phone'
                        ? 'Your phone number could not be verified. Please check it and try again.'
                        : error === 'configuration'
                          ? 'Registration is temporarily unavailable because the live site is missing its database connection settings. Please contact the site owner.'
                          : 'Your registration could not be completed right now. Please check your details and try again.'}
                </p>
                {error === 'duplicate_email' && (
                  <button
                    type="button"
                    onClick={() => {
                      clearError();
                      setShowRecovery(true);
                    }}
                    className="mt-2 inline-flex items-center gap-1.5 font-semibold text-gold-dark underline underline-offset-2 hover:text-ink"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    I already registered — restore my access
                  </button>
                )}
              </div>
            </div>
          )}

          {showRecovery && (
            <div className="mt-6 rounded-2xl border border-gold/30 bg-champagne/40 p-5">
              <p className="font-display text-base font-semibold text-ink">
                Already registered? Restore your access
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Enter the same email address and phone number you registered
                with, and we will unlock the WhatsApp group for you again.
              </p>
              <form onSubmit={handleRecovery} noValidate className="mt-4 space-y-4">
                <div>
                  <label htmlFor="recover-email" className="mb-2 block text-sm font-semibold text-ink">
                    Email Address
                  </label>
                  <input
                    id="recover-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    className={inputClass(Boolean(fieldErrors.email))}
                  />
                  {fieldErrors.email && (
                    <p role="alert" className="mt-2 text-sm text-red-600">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="recover-phone" className="mb-2 block text-sm font-semibold text-ink">
                    Phone Number
                  </label>
                  <input
                    id="recover-phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (fieldErrors.phone) setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="e.g. 0801 234 5678"
                    className={inputClass(Boolean(fieldErrors.phone))}
                  />
                  {fieldErrors.phone && (
                    <p role="alert" className="mt-2 text-sm text-red-600">
                      {fieldErrors.phone}
                    </p>
                  )}
                </div>
                {error === 'generic' && (
                  <p role="alert" className="text-sm text-red-600">
                    We could not find a registration matching those details.
                    Please double-check your email and phone number.
                  </p>
                )}
                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="submit"
                    disabled={registering}
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition-all duration-300 hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {registering ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Checking...
                      </>
                    ) : (
                      'RESTORE MY ACCESS'
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowRecovery(false);
                      clearError();
                    }}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-gold/40 px-6 py-3 text-xs font-bold uppercase tracking-widest text-ink transition-colors duration-300 hover:bg-champagne/60"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          <button
            type="submit"
            disabled={registering}
            className="mt-8 inline-flex min-h-[56px] w-full items-center justify-center gap-3 rounded-full bg-whatsapp px-8 py-4 text-sm font-bold tracking-wide text-white shadow-lg shadow-whatsapp/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-whatsapp-dark hover:shadow-xl hover:shadow-whatsapp/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp-dark focus-visible:ring-offset-2 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {registering ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                OPENING YOUR WHATSAPP GROUP...
              </>
            ) : (
              <>
                <WhatsappIcon className="h-5 w-5" />
                REGISTER &amp; JOIN WHATSAPP GROUP
              </>
            )}
          </button>

          <p className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-muted">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            Your details are stored securely. No payment is required at this
            stage.
          </p>
        </form>

        <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-muted">
          <WhatsappIcon className="h-4 w-4 text-whatsapp" />
          One click registers you and opens the official WhatsApp group
          automatically.
        </p>
      </div>
    </section>
  );
}
