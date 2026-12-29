import { Check, ShieldCheck } from 'lucide-react';
import { RegisterCta, useScrollToRegister } from '@/components/WhatsAppCta';

const included = [
  '24 live interactive classes across the programme.',
  'Two classes every week.',
  'Guided French lessons.',
  'Pronunciation and speaking practice.',
  'Vocabulary and grammar lessons.',
  'Reading and writing exercises.',
  'Listening activities.',
  'Quizzes and assignments.',
  'Practical conversational exercises.',
];

export function Pricing() {
  const scrollToRegister = useScrollToRegister();

  return (
    <section id="pricing" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-label justify-center">Pricing</p>
          <h2 className="text-3xl font-bold text-ink sm:text-4xl">
            Start Your French Learning Journey Today.
          </h2>
          <div className="gold-rule mt-5" />
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-gold/30 shadow-xl shadow-gold/10">
          <div className="bg-gradient-to-b from-champagne to-white px-8 py-10 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-dark">
              Monthly Tuition
            </p>
            <p className="mt-4 font-display text-5xl font-bold text-ink sm:text-6xl">
              ₦23,000
              <span className="ml-2 align-middle font-body text-base font-medium text-muted">
                / month
              </span>
            </p>
            <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-muted">
              An affordable opportunity to develop practical French
              communication skills through structured live online lessons.
            </p>
          </div>

          <div className="border-t border-gold/20 bg-cream px-8 py-10">
            <h3 className="text-center font-display text-xl font-semibold text-ink">
              What Is Included?
            </h3>
            <ul className="mx-auto mt-6 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mx-auto mt-8 flex max-w-2xl items-start gap-3 rounded-xl border border-gold/25 bg-white p-5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-muted">
                <strong className="font-semibold text-ink">Note:</strong> ₦23,000
                is the monthly tuition fee. Payment instructions will be shared
                in the official WhatsApp group after registration.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 text-center">
          <RegisterCta onClick={scrollToRegister} className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}
