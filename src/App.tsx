import { useEffect } from 'react';
import { WhatsAppAccessProvider } from '@/context/WhatsAppAccessContext';
import { trackViewContent } from '@/lib/pixel';
import { Header } from '@/components/sections/Header';
import { Hero } from '@/components/sections/Hero';
import { WhoShouldJoin } from '@/components/sections/WhoShouldJoin';
import { CourseIntro } from '@/components/sections/CourseIntro';
import { WhatYouLearn } from '@/components/sections/WhatYouLearn';
import { LearningExperience } from '@/components/sections/LearningExperience';
import { ProgrammeStructure } from '@/components/sections/ProgrammeStructure';
import { ProgrammeDetails } from '@/components/sections/ProgrammeDetails';
import { Pricing } from '@/components/sections/Pricing';
import { Faq } from '@/components/sections/Faq';
import { Registration } from '@/components/sections/Registration';
import { FinalCta } from '@/components/sections/FinalCta';
import { Footer } from '@/components/sections/Footer';
import { FloatingWhatsApp } from '@/components/sections/FloatingWhatsApp';

function App() {
  useEffect(() => {
    const timer = window.setTimeout(() => trackViewContent(), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <WhatsAppAccessProvider>
      <div className="min-h-screen overflow-x-hidden bg-cream">
        <Header />
        <main>
          <Hero />
          <WhoShouldJoin />
          <CourseIntro />
          <WhatYouLearn />
          <LearningExperience />
          <ProgrammeStructure />
          <ProgrammeDetails />
          <Pricing />
          <Faq />
          <Registration />
          <FinalCta />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </WhatsAppAccessProvider>
  );
}

export default App;
