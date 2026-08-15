import React from 'react';
import { LandingNavbar } from '../components/navbar/LandingNavbar';
import { HeroSection } from '../components/landing/HeroSection';
import { EmotionalStatementSection } from '../components/landing/EmotionalStatementSection';
import { HowItWorksSection } from '../components/landing/HowItWorksSection';
import { ShowcaseSection } from '../components/landing/ShowcaseSection';
import { MemoryVaultSection } from '../components/landing/MemoryVaultSection';
import { LifeTimelineSection } from '../components/landing/LifeTimelineSection';
import { StoriesSection } from '../components/landing/StoriesSection';
import { VoiceExperienceSection } from '../components/landing/VoiceExperienceSection';
import { FamilySharingSection } from '../components/landing/FamilySharingSection';
import { PrivacySection } from '../components/landing/PrivacySection';
import { FinalCtaSection } from '../components/landing/FinalCtaSection';
import { FooterSection } from '../components/landing/FooterSection';

import { MemoryModal } from '../components/ui/MemoryModal';
import { UploadMemoryModal } from '../components/ui/UploadMemoryModal';
import { StoryReaderModal } from '../components/ui/StoryReaderModal';
import { TimelineDetailModal } from '../components/ui/TimelineDetailModal';
import { ToastContainer } from '../components/ui/ToastContainer';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-stone-900 dark:bg-stone-950 dark:text-stone-100 flex flex-col selection:bg-gold-200 selection:text-stone-900">
      <LandingNavbar />
      
      <main className="flex-1">
        <HeroSection />
        <EmotionalStatementSection />
        <HowItWorksSection />
        <ShowcaseSection />
        <MemoryVaultSection />
        <LifeTimelineSection />
        <StoriesSection />
        <VoiceExperienceSection />
        <FamilySharingSection />
        <PrivacySection />
        <FinalCtaSection />
      </main>

      <FooterSection />

      {/* Global Interactive Modals */}
      <MemoryModal />
      <UploadMemoryModal />
      <StoryReaderModal />
      <TimelineDetailModal />
      <ToastContainer />
    </div>
  );
};
