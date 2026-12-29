import {
  Volume2,
  BookOpen,
  Scissors,
  PenLine,
  BookMarked,
  FileEdit,
  Headphones,
  MessagesSquare,
  Target,
} from 'lucide-react';
import { RegisterCta, useScrollToRegister } from '@/components/WhatsAppCta';

const outcomes = [
  {
    icon: Volume2,
    title: 'French Pronunciation',
    body: 'Learn how French words and expressions are pronounced correctly.',
  },
  {
    icon: BookOpen,
    title: 'Everyday French Vocabulary',
    body: 'Build a useful vocabulary for everyday communication and practical situations.',
  },
  {
    icon: Scissors,
    title: 'Basic French Grammar',
    body: 'Understand foundational grammar rules and how to use them.',
  },
  {
    icon: PenLine,
    title: 'Sentence Construction',
    body: 'Learn how to form simple and meaningful French sentences.',
  },
  {
    icon: BookMarked,
    title: 'Reading and Comprehension',
    body: 'Develop the ability to read and understand basic French texts.',
  },
  {
    icon: FileEdit,
    title: 'Writing and Expression',
    body: 'Practise writing simple French words, sentences and expressions.',
  },
  {
    icon: Headphones,
    title: 'Listening and Understanding',
    body: 'Develop your ability to recognise French words and understand spoken expressions.',
  },
  {
    icon: MessagesSquare,
    title: 'Speaking and Conversation',
    body: 'Practise speaking French through guided exercises and practical conversational activities.',
  },
];

export function WhatYouLearn() {
  const scrollToRegister = useScrollToRegister();

  return (
    <section id="what-you-learn" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl-tight px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-label justify-center">What You Will Learn</p>
          <h2 className="text-3xl font-bold text-ink sm:text-4xl">
            What Will You Learn in 12 Weeks?
          </h2>
          <div className="gold-rule mt-5" />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {outcomes.map(({ icon: Icon, title, body }) => (
            <article
              key={title}
              className="group rounded-2xl border border-gold/20 bg-cream p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-lg hover:shadow-gold/10"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-champagne text-gold-dark transition-colors duration-300 group-hover:bg-gold group-hover:text-white">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-12 flex max-w-3xl items-start gap-4 rounded-2xl border-l-4 border-gold bg-champagne/50 p-6">
          <Target className="mt-1 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
          <p className="font-display text-lg font-medium leading-relaxed text-ink">
            The goal is not just to memorise French words. It is to develop the
            ability to understand, construct and use French in practical
            situations.
          </p>
        </div>

        <div className="mt-10 text-center">
          <RegisterCta onClick={scrollToRegister} className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}
