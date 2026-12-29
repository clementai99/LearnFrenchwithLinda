import { MoveRight } from 'lucide-react';
import { RegisterCta, useScrollToRegister } from '@/components/WhatsAppCta';

const stages = [
  {
    number: 'Stage 1',
    title: 'Building Your Foundation',
    areas: [
      'Introduction to French',
      'French pronunciation',
      'Basic vocabulary',
      'Simple expressions',
      'Foundational grammar',
      'Understanding basic French structures',
    ],
  },
  {
    number: 'Stage 2',
    title: 'Developing Communication Skills',
    areas: [
      'Sentence construction',
      'Vocabulary development',
      'Reading and writing',
      'Listening comprehension',
      'Everyday French expressions',
      'Guided speaking exercises',
    ],
  },
  {
    number: 'Stage 3',
    title: 'Practical Application',
    areas: [
      'Conversational exercises',
      'Writing practice',
      'Listening comprehension',
      'Vocabulary reinforcement',
      'Speaking practice',
      'Confidence-building activities',
    ],
  },
];

const progression = ['Foundation', 'Communication', 'Practical Application'];

export function ProgrammeStructure() {
  const scrollToRegister = useScrollToRegister();

  return (
    <section id="programme-structure" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl-tight px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-label justify-center">Programme Structure</p>
          <h2 className="text-3xl font-bold text-ink sm:text-4xl">
            Your 12-Week Learning Journey
          </h2>
          <div className="gold-rule mt-5" />
        </div>

        <div
          className="mt-12 flex flex-col items-center justify-center gap-3 rounded-2xl border border-gold/25 bg-champagne/40 px-4 py-6 sm:flex-row sm:gap-5"
          aria-label="Foundation to Communication to Practical Application"
        >
          {progression.map((label, index) => (
            <div key={label} className="flex items-center gap-3 sm:gap-5">
              <span className="rounded-full bg-ink px-5 py-2 text-xs font-bold uppercase tracking-widest text-white">
                {label}
              </span>
              {index < progression.length - 1 && (
                <MoveRight
                  className="h-5 w-5 shrink-0 rotate-90 text-gold-dark sm:rotate-0"
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {stages.map(({ number, title, areas }, index) => (
            <article
              key={title}
              className="rounded-2xl border border-gold/20 bg-cream p-7 shadow-sm transition-all duration-300 hover:border-gold/50 hover:shadow-lg hover:shadow-gold/10"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold font-display text-lg font-bold text-white">
                  {index + 1}
                </span>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
                  {number}
                </p>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-ink">{title}</h3>
              <ul className="mt-4 space-y-2.5 border-t border-gold/15 pt-4">
                {areas.map((area) => (
                  <li key={area} className="flex items-start gap-2.5 text-sm text-muted">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    {area}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <RegisterCta onClick={scrollToRegister} className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}
