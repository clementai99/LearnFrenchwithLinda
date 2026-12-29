import { CalendarDays, Clock, GraduationCap, MessageCircle, Mic, Users, CalendarCheck } from 'lucide-react';
import { RegisterCta, useScrollToRegister } from '@/components/WhatsAppCta';

const highlights = [
  { icon: CalendarDays, label: '12-Week Training Programme' },
  { icon: CalendarCheck, label: '24 Live Interactive Classes' },
  { icon: Clock, label: 'Two Classes Every Week' },
  { icon: GraduationCap, label: 'Complete Beginner Friendly' },
  { icon: MessageCircle, label: 'Live WhatsApp Learning' },
  { icon: Mic, label: 'Practical Speaking & Conversation' },
];

export function Hero() {
  const scrollToRegister = useScrollToRegister();

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-b from-champagne/60 via-cream to-cream"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(201,162,39,0.12), transparent 70%)',
        }}
      />
      <div className="relative mx-auto max-w-4xl px-4 pb-16 pt-20 text-center sm:px-6 sm:pt-28">
        <p className="section-label justify-center">Online French Language Course</p>

        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-6xl">
          Learn French From Scratch.
          <span className="mt-2 block italic text-gold-dark">Speak With Confidence.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Your journey to speaking French confidently starts here. Join our
          interactive online French classes and develop practical French
          communication skills, even if you're a complete beginner.
        </p>

        <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-gold/25 bg-white/70 p-6 shadow-sm backdrop-blur-sm">
          <p className="font-display text-lg font-semibold text-ink">
            Preparing to travel, study or relocate abroad?
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
            French can help you communicate more confidently in French-speaking
            countries. Start building your language skills before your next
            international journey.
          </p>
        </div>

        <div className="mx-auto mt-8 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-gold/30 bg-white px-5 py-2.5 text-sm font-semibold text-ink shadow-sm">
          <CalendarDays className="h-4 w-4 text-gold-dark" aria-hidden="true" />
          Classes begin: Monday, 11 January 2027
        </div>

        <div className="mt-10">
          <RegisterCta onClick={scrollToRegister} className="w-full sm:w-auto" />
        </div>

        <ul className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-3 rounded-xl border border-gold/20 bg-white px-4 py-3 text-left text-sm font-medium text-ink shadow-sm transition-colors duration-300 hover:border-gold/50"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-champagne text-gold-dark">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              {label}
            </li>
          ))}
        </ul>

        <p className="mt-8 flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-muted">
          <Users className="h-3.5 w-3.5" aria-hidden="true" />
          No prior French knowledge required
        </p>
      </div>
    </section>
  );
}
