import { Plane, Home, GraduationCap, Briefcase, Sprout, Map, Sparkles, ArrowRight } from 'lucide-react';
import { RegisterCta, useScrollToRegister } from '@/components/WhatsAppCta';

const audiences = [
  {
    icon: Plane,
    title: 'People Preparing to Travel Abroad',
    body: "If you are planning an international trip, learning basic French can help you communicate more effectively during everyday interactions in French-speaking destinations.",
  },
  {
    icon: Home,
    title: 'Aspiring Immigrants and People Planning to Relocate',
    body: 'If you are preparing to move to a French-speaking country, begin developing useful language skills before your relocation.',
  },
  {
    icon: GraduationCap,
    title: 'Students and International Study Aspirants',
    body: 'Build a foundation in French that can support your communication and preparation for international academic opportunities.',
  },
  {
    icon: Briefcase,
    title: 'Working Professionals',
    body: 'Develop an additional language skill that can expand your communication abilities and professional exposure.',
  },
  {
    icon: Sprout,
    title: 'Complete Beginners',
    body: 'You do not need any previous knowledge of French. The programme starts from the fundamentals.',
  },
  {
    icon: Map,
    title: 'Travellers and Tourism Enthusiasts',
    body: 'Learn practical expressions that can make interactions during international travel easier.',
  },
  {
    icon: Sparkles,
    title: 'Personal Development Enthusiasts',
    body: 'Challenge yourself, learn a new language and develop an additional communication skill.',
  },
];

export function WhoShouldJoin() {
  const scrollToRegister = useScrollToRegister();

  return (
    <section id="who-should-join" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-6xl-tight px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-label justify-center">Who Should Join This Course?</p>
          <h2 className="text-3xl font-bold text-ink sm:text-4xl">
            Who Is This French Course For?
          </h2>
          <div className="gold-rule mt-5" />
          <p className="mt-5 text-base leading-relaxed text-muted">
            Whether you are preparing for an international journey, planning to
            relocate, pursuing education abroad or simply interested in learning
            a new language, this programme is designed to help you build
            practical French communication skills from scratch.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map(({ icon: Icon, title, body }, index) => (
            <li
              key={title}
              className="group relative rounded-2xl border border-gold/20 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-lg hover:shadow-gold/10"
            >
              <span className="absolute right-5 top-5 font-display text-4xl font-semibold text-champagne transition-colors duration-300 group-hover:text-gold/40">
                {index + 1}
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-champagne text-gold-dark transition-colors duration-300 group-hover:bg-gold group-hover:text-white">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 pr-8 text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
            </li>
          ))}
          <li className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-gold/30 bg-gradient-to-br from-champagne to-white p-6 text-center shadow-sm">
            <p className="font-display text-xl font-semibold text-ink">
              Ready to begin your French journey?
            </p>
            <RegisterCta onClick={scrollToRegister} className="w-full" />
          </li>
        </ol>
      </div>
    </section>
  );
}
