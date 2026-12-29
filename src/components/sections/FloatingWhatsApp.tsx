import { Loader2, MessageCircle } from 'lucide-react';
import { useWhatsAppAccess } from '@/context/WhatsAppAccessContext';
import { WhatsappIcon } from '@/components/WhatsAppCta';

export function FloatingWhatsApp() {
  const { registered, openWhatsAppGroup, groupUrlLoading } = useWhatsAppAccess();

  const handleClick = () => {
    if (registered) {
      void openWhatsAppGroup();
      return;
    }
    document
      .getElementById('register')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={
        registered ? 'Open the official WhatsApp group' : 'Register via WhatsApp'
      }
      className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-whatsapp py-3.5 pl-4 pr-5 text-white shadow-xl shadow-whatsapp/30 transition-all duration-300 hover:-translate-y-1 hover:bg-whatsapp-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp-dark focus-visible:ring-offset-2 ${
        registered ? 'pr-4' : ''
      }`}
    >
      {groupUrlLoading ? (
        <Loader2 className="h-7 w-7 animate-spin" aria-hidden="true" />
      ) : registered ? (
        <MessageCircle className="h-7 w-7" aria-hidden="true" />
      ) : (
        <WhatsappIcon className="h-7 w-7" />
      )}
      <span className="hidden text-sm font-bold tracking-wide sm:inline">
        {registered ? 'OPEN WHATSAPP GROUP' : 'REGISTER VIA WHATSAPP'}
      </span>
    </button>
  );
}
