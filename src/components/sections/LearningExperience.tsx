import {
  Radio,
  Mic,
  MessagesSquare,
  Headphones,
  PenLine,
  ClipboardList,
  NotebookPen,
  Repeat,
  Braces,
} from 'lucide-react';
import { RegisterCta, useScrollToRegister } from '@/components/WhatsAppCta';

const features = [
  { icon: Radio, title: 'Live interactive lessons' },
  { icon: Mic, title: 'Guided pronunciation practice' },
  { icon: MessagesSquare, title: 'Speaking and conversation exercises' },
  { icon: Headphones, title: 'Listening activities' },
  { icon: PenLine, title: 'Writing exercises' },
  { icon: ClipboardList, title: 'Quizzes and assessments' },
  { icon: NotebookPen, title: 'Practical assignments' },
  { icon: Repeat, title: 'Vocabulary reinforcement' },
  { icon: Braces, title: 'Guided sentence construction' },
];

export function LearningExperience() {
  const scrollToRegister = useScrollToRegister();

  return (
    <section id="learning-experience" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-6xl-tight px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-label justify-center">The Learning Experience</p>
          <h2 className="text-3xl font-bold text-ink sm:text-4xl">
            More Than Just Watching Lessons. You Will Practise.
          </h2>
          <div className="gold-rule mt-5" />
          <p className="mt-5 text-base leading-relaxed text-muted">
            This programme is fully interactive and participation-based. You
            will not just watch — you will take part in every class.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title }) => (
            <li
              key={title}
              className="flex items-center gap-4 rounded-2xl border border-gold/20 bg-white p-5 shadow-sm transition-all duration-300 hover:border-gold/50 hover:shadow-md hover:shadow-gold/10"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-champagne text-gold-dark">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold text-ink sm:text-base">{title}</span>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-12 max-w-3xl space-y-4 text-center">
          <p className="text-base leading-relaxed text-muted">
            You will have opportunities to practise what you learn through
            structured exercises and interactive learning activities.
          </p>
          <p className="text-base leading-relaxed text-muted">
            The programme is designed to help you progressively develop your
            confidence in understanding and using French.
          </p>
        </div>

        <div className="mt-10 text-center">
          <RegisterCta onClick={scrollToRegister} className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}
