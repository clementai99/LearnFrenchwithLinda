import { useWhatsAppCta } from '@/hooks/useWhatsAppCta';
import { WhatsappIcon } from '@/components/WhatsAppCta';

export function Footer() {
  const { handleWhatsAppCta } = useWhatsAppCta();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gold/20 bg-ink py-14">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <p className="font-display text-2xl font-bold text-white">
          LEARN FRENCH <span className="text-gold">WITH LINDA</span>
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/60">
          Building practical French communication skills, one lesson at a time.
        </p>
        <div className="mt-8">
          <button
            type="button"
            onClick={handleWhatsAppCta}
            className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-whatsapp px-7 py-3 text-xs font-bold tracking-wide text-white shadow-lg shadow-whatsapp/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-whatsapp-dark sm:text-sm"
          >
            <WhatsappIcon className="h-4 w-4" />
            REGISTER VIA WHATSAPP
          </button>
        </div>
        <p className="mt-10 text-xs text-white/40">
          © {year} LEARN FRENCH WITH LINDA. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
