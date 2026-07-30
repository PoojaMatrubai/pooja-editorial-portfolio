import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutBoardSection from './components/AboutBoardSection';
import FeaturedWorkSection from './components/FeaturedWorkSection';
import SkillsStickersSection from './components/SkillsStickersSection';
import TimelineSection from './components/TimelineSection';
import ContactPostcardSection from './components/ContactPostcardSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#1C1B1F]">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <AboutBoardSection />
        <FeaturedWorkSection />
        <SkillsStickersSection />
        <TimelineSection />
        <ContactPostcardSection />
      </main>
      <Footer />
    </div>
  );
}
