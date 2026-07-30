import React, { useState, useEffect } from 'react';
import { Sparkles, Heart, Mail, FileText } from 'lucide-react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'py-3 bg-[#FAFAFA]/85 backdrop-blur-md border-b border-[#E4E2EB]/60 shadow-sm' : 'py-5 bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Brand / Name Logo */}
        <a href="#hero" className="group flex items-center gap-2">
          <span className="font-serif-editorial text-2xl font-bold tracking-tight text-[#1C1B1F] group-hover:text-[#6C5CE7] transition-colors">
            Pooja A.
          </span>
          <span className="font-handwritten text-lg text-[#E84393] transform group-hover:rotate-12 transition-transform duration-200 inline-block">
            ♡
          </span>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5E5B68]">
          <a href="#about" className="hover:text-[#1C1B1F] hover:underline underline-offset-4 decoration-[#EAE6F8] decoration-2 transition-all">
            About Me
          </a>
          <a href="#work" className="hover:text-[#1C1B1F] hover:underline underline-offset-4 decoration-[#FCE7F0] decoration-2 transition-all">
            Featured Work
          </a>
          <a href="#skills" className="hover:text-[#1C1B1F] hover:underline underline-offset-4 decoration-[#FEF5D0] decoration-2 transition-all">
            Skills & Tools
          </a>
          <a href="#experience" className="hover:text-[#1C1B1F] hover:underline underline-offset-4 decoration-[#E2EEDD] decoration-2 transition-all">
            Experience
          </a>
          <a href="#contact" className="hover:text-[#1C1B1F] hover:underline underline-offset-4 decoration-[#EAE6F8] decoration-2 transition-all">
            Postcard
          </a>
        </nav>

        {/* CTA Button */}
        <div className="flex items-center gap-3">
          <a 
            href="#contact" 
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[#1C1B1F] text-[#FAFAFA] rounded-full hover:bg-[#6C5CE7] hover:shadow-md transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FEF5D0]" />
            Let's Chat
          </a>
        </div>
      </div>
    </header>
  );
}
