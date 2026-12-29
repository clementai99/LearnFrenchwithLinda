import { RegisterCta, useScrollToRegister } from '@/components/WhatsAppCta';

const highlights = [
  '12 Weeks',
  '24 Live Interactive Classes',
  'Mondays and Thursdays',
  '4:00 PM – 5:00 PM',
  '₦23,000 Monthly',
  'Starts 11 January 2027',
];

export function FinalCta() {
  const scrollToRegister = useScrollToRegister();

  return (
    <section
      id="final-cta"
      className="relative overflow-hidden bg-gradient-to-b from-champagne to-cream py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 60% at 50% 100%, rgba(201,162,39,0.14), transparent 70%)',
        }}
      />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-bold text-ink sm:text-4xl lg:text-5xl">
          Your Journey to Speaking French Starts Now.
        </h2>
        <div className="gold-rule mt-5" />

        <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
          <p>
            Whether you are preparing to travel abroad, planning to relocate,
            pursuing international education or simply interested in learning a
            new language, this is your opportunity to get started.
          </p>
          <p>
            Join <strong className="font-semibold text-ink">LEARN FRENCH WITH LINDA</strong>{' '}
            and begin developing practical French communication skills from
            scratch.
          </p>
        </div>

        <ul className="mx-auto mt-8 flex max-w-2xl flex-wrap items-center justify-center gap-2.5">
          {highlights.map((item) => (
            <li
              key={item}
              className="rounded-full border border-gold/30 bg-white px-4 py-2 text-sm font-semibold text-ink shadow-sm"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <RegisterCta onClick={scrollToRegister} className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}
