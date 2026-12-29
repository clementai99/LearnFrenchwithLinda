import {
  Globe,
  Award,
  User,
  CalendarDays,
  CalendarCheck,
  CalendarRange,
  Clock,
  MessageCircle,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { RegisterCta, useScrollToRegister } from '@/components/WhatsAppCta';

const details = [
  { icon: Globe, label: 'Programme', value: 'Online French Language Training' },
  { icon: Award, label: 'Brand', value: 'LEARN FRENCH WITH LINDA' },
  { icon: User, label: 'Instructor', value: 'Coach Linda' },
  { icon: CalendarDays, label: 'Duration', value: '12 Weeks' },
  { icon: CalendarCheck, label: 'Total Classes', value: '24 Live Interactive Classes' },
  { icon: CalendarRange, label: 'Frequency', value: 'Twice Weekly' },
  { icon: CalendarDays, label: 'Class Days', value: 'Mondays and Thursdays', highlight: true },
  { icon: Clock, label: 'Class Time', value: '4:00 PM – 5:00 PM', highlight: true },
  { icon: MessageCircle, label: 'Learning Platform', value: 'WhatsApp' },
  { icon: CalendarDays, label: 'Start Date', value: 'Monday, 11 January 2027', highlight: true },
  { icon: Sparkles, label: 'Experience Level', value: 'Complete Beginners' },
  { icon: Wallet, label: 'Monthly Tuition', value: '₦23,000' },
];

export function ProgrammeDetails() {
  const scrollToRegister = useScrollToRegister();

  return (
    <section id="programme-details" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-label justify-center">Programme Details</p>
          <h2 className="text-3xl font-bold text-ink sm:text-4xl">
            Everything You Need to Know
          </h2>
          <div className="gold-rule mt-5" />
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-gold/25 bg-white shadow-sm">
          <dl className="divide-y divide-gold/10">
            {details.map(({ icon: Icon, label, value, highlight }) => (
              <div
                key={label}
                className={`flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:justify-between ${
                  highlight ? 'bg-champagne/40' : ''
                }`}
              >
                <dt className="flex items-center gap-3 text-sm font-medium text-muted">
                  <Icon className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  {label}
                </dt>
                <dd
                  className={`pl-7 text-sm font-semibold sm:pl-0 sm:text-right ${
                    highlight ? 'text-base text-gold-dark' : 'text-ink'
                  }`}
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-muted">
          Classes hold live on WhatsApp every Monday and Thursday, 4:00 PM to
          5:00 PM, starting Monday, 11 January 2027.
        </p>

        <div className="mt-10 text-center">
          <RegisterCta onClick={scrollToRegister} className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}
