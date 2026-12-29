import { useEffect, useState } from 'react';
import { useWhatsAppCta } from '@/hooks/useWhatsAppCta';
import { WhatsappIcon } from '@/components/WhatsAppCta';

export function Header() {
  const { handleWhatsAppCta } = useWhatsAppCta();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-gold/20 bg-cream/95 shadow-sm backdrop-blur-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl-tight items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#hero" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold font-display text-base font-bold text-white">
            F
          </span>
          <span className="font-display text-sm font-bold uppercase tracking-wide text-ink sm:text-base">
            Learn French <span className="text-gold-dark">with Linda</span>
          </span>
        </a>
        <button
          type="button"
          onClick={handleWhatsAppCta}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-whatsapp px-4 py-2.5 text-xs font-bold tracking-wide text-white shadow-md shadow-whatsapp/25 transition-all duration-300 hover:bg-whatsapp-dark hover:shadow-lg sm:px-6 sm:text-sm"
        >
          <WhatsappIcon className="h-4 w-4" />
          REGISTER VIA WHATSAPP
        </button>
      </div>
    </header>
  );
}
