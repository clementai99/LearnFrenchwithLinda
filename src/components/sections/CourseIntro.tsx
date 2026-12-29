import { BadgeCheck } from 'lucide-react';
import { RegisterCta, useScrollToRegister } from '@/components/WhatsAppCta';

export function CourseIntro() {
  const scrollToRegister = useScrollToRegister();

  return (
    <section id="course-intro" className="relative overflow-hidden bg-ink py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 50% 60% at 80% 20%, rgba(201,162,39,0.15), transparent 70%)',
        }}
      />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p className="section-label justify-center text-gold">Course Introduction</p>
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          Your Journey to Speaking French Starts Here.
        </h2>
        <div className="gold-rule mt-5" />

        <div className="mt-8 space-y-5 text-left text-base leading-relaxed text-white/80 sm:text-left">
          <p>Learning a new language does not have to be complicated.</p>
          <p>
            <strong className="font-semibold text-white">LEARN FRENCH WITH LINDA</strong>{' '}
            is a structured 12-week online French language training programme
            designed to take complete beginners through the foundations of
            French and help them develop practical communication skills.
          </p>
          <p>
            Through live interactive classes, guided exercises, quizzes,
            assignments and practical speaking activities, you will progressively
            develop your ability to understand and use French.
          </p>
          <p>
            Whether your goal is to travel, study, work, relocate or simply
            acquire a new language, this programme provides a structured
            starting point.
          </p>
        </div>

        <figure className="mt-10 flex items-start gap-3 rounded-2xl border border-gold/30 bg-white/5 p-6 text-left">
          <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
          <blockquote className="text-sm italic leading-relaxed text-white/85">
            Coach Linda is an experienced French tutor with over a decade of
            teaching experience and a strong academic background in French.
          </blockquote>
        </figure>

        <div className="mt-10">
          <RegisterCta onClick={scrollToRegister} className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}
