export const META_PIXEL_ID = '1495465802792054';

type FbqFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    fbq?: FbqFn;
  }
}

let viewContentLoaded = false;
let leadFired = false;
let completeRegistrationFired = false;

export function trackPageView() {
  window.fbq?.('track', 'PageView');
}

export function trackViewContent() {
  if (viewContentLoaded) return;
  viewContentLoaded = true;
  window.fbq?.('track', 'ViewContent', {
    content_name: 'Learn French With Linda - January 2027 Programme',
    content_category: 'Online French Language Course',
    value: 23000,
    currency: 'NGN',
  });
}

export function trackLead() {
  if (leadFired) return;
  leadFired = true;
  window.fbq?.('track', 'Lead', { content_name: 'French Course Registration' });
}

export function trackCompleteRegistration() {
  if (completeRegistrationFired) return;
  completeRegistrationFired = true;
  window.fbq?.('track', 'CompleteRegistration', {
    content_name: 'French Course Registration',
  });
}

export function trackWhatsAppGroupClick() {
  window.fbq?.('trackCustom', 'WhatsAppGroupClick', {
    content_name: 'Official WhatsApp Group Access',
  });
}
