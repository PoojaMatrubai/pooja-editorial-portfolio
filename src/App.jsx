import React from 'react';
import CustomCursor from './components/CustomCursor';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturedWorkSection from './components/FeaturedWorkSection';
import AboutBoardSection from './components/AboutBoardSection';
import SkillsStickersSection from './components/SkillsStickersSection';
import TimelineSection from './components/TimelineSection';
import ContactPostcardSection from './components/ContactPostcardSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#2D1E18] selection:bg-[#D8E8F2] selection:text-[#2D1E18] relative font-sans">
      {/* Chic Tactile Floating Cursor */}
      <CustomCursor />

      {/* Navigation Bar */}
      <Header />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <HeroSection />
        <FeaturedWorkSection />
        <AboutBoardSection />
        <SkillsStickersSection />
        <TimelineSection />
        <ContactPostcardSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
