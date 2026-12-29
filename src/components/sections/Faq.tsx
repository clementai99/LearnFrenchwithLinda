import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { RegisterCta, useScrollToRegister } from '@/components/WhatsAppCta';

const faqs = [
  {
    q: 'How much does the programme cost?',
    a: ['The programme costs ₦23,000 per month.'],
  },
  {
    q: "I'm planning to travel abroad soon. Will this course help me?",
    a: [
      'Yes. This course is suitable for people preparing to travel, study, work or relocate to French-speaking countries.',
      'You will develop practical French communication skills, including pronunciation, vocabulary, listening, speaking and everyday expressions.',
      "Learning before your journey can help you communicate more confidently in everyday situations.",
      'The programme is beginner-friendly, so you do not need previous knowledge of French.',
    ],
  },
  {
    q: 'Do I need previous knowledge of French to join?',
    a: ['No. The programme is designed for complete beginners. You do not need any previous knowledge of French to participate.'],
  },
  {
    q: 'How long does the programme last?',
    a: ['The programme lasts 12 weeks and consists of 24 live interactive classes.'],
  },
  {
    q: 'How many classes will we have each week?',
    a: ['There will be two classes every week, on Mondays and Thursdays.'],
  },
  {
    q: 'What time do classes hold?',
    a: ['Classes hold from 4:00 PM to 5:00 PM.'],
  },
  {
    q: 'Where will the classes take place?',
    a: ['Classes will be conducted live and interactively through WhatsApp.'],
  },
  {
    q: 'How do I make payment?',
    a: [
      'First, complete your registration on this website and join the official WhatsApp group.',
      'Further programme information and payment instructions will be communicated through the official group.',
    ],
  },
  {
    q: 'What exactly will I learn?',
    a: [
      'You will learn French pronunciation, everyday vocabulary, basic grammar, sentence construction, reading, writing, listening and speaking.',
      'The programme also includes practical conversational exercises.',
    ],
  },
  {
    q: 'Will there be assignments and quizzes?',
    a: [
      'Yes. The programme includes quizzes, assignments, writing exercises, speaking activities and other practical learning exercises.',
    ],
  },
  {
    q: 'Will I have the opportunity to practise speaking French?',
    a: [
      'Yes. Speaking practice is an important part of the programme. You will participate in guided speaking exercises and practical conversational activities.',
    ],
  },
  {
    q: 'Can I join if I am not in Lagos?',
    a: [
      'Yes. The programme is online, so you can participate from anywhere as long as you have a reliable internet connection and access to WhatsApp.',
    ],
  },
  {
    q: 'When does the programme start?',
    a: ['The programme begins on Monday, 11 January 2027.'],
  },
  {
    q: 'How do I join the class after registering?',
    a: [
      'After successfully completing your registration, you will be given access to the official WhatsApp group.',
      'Further information about the programme and payment instructions will be communicated there.',
    ],
  },
  {
    q: 'Do I need a laptop to participate?',
    a: ['No. A smartphone, WhatsApp and a reliable internet connection are sufficient.'],
  },
  {
    q: 'What happens if I miss a class?',
    a: [
      'If you miss a class, contact the instructor through the official WhatsApp community for information about the missed lesson and any available learning materials.',
    ],
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const scrollToRegister = useScrollToRegister();

  return (
    <section id="faq" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <p className="section-label justify-center">FAQ</p>
          <h2 className="text-3xl font-bold text-ink sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <div className="gold-rule mt-5" />
        </div>

        <div className="mt-12 space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.q}
                className={`overflow-hidden rounded-2xl border bg-white transition-colors duration-300 ${
                  isOpen ? 'border-gold/50 shadow-md shadow-gold/10' : 'border-gold/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-sm font-semibold text-ink sm:text-base">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-gold-dark transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={`faq-panel-${index}`}
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-3 border-t border-gold/15 px-6 py-5">
                      {faq.a.map((paragraph, pIndex) => (
                        <p key={pIndex} className="text-sm leading-relaxed text-muted">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <RegisterCta onClick={scrollToRegister} className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}
