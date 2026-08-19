import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, ArrowUpRight, Heart, Bookmark } from 'lucide-react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setScrolled(currentScroll > 30);

      const sections = ['hero', 'work', 'about', 'skills', 'experience', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180 && rect.bottom >= 180) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Featured Work', href: '#work', id: 'work' },
    { label: 'About & Bio', href: '#about', id: 'about' },
    { label: 'Skills Matrix', href: '#skills', id: 'skills' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className={`px-6 transition-all duration-300 ${
        scrolled 
          ? 'py-3.5 bg-[#FAF7F2]/90 backdrop-blur-md border-b-2 border-dashed border-[#2D1E18]/15 shadow-md' 
          : 'py-6 bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Brand Stationery Stamp Logo */}
          <a href="#hero" className="group flex items-center gap-3 cursor-pointer">
            <div className="px-3 py-1 rounded-xl bg-[#2D1E18] text-[#FAF7F2] font-serif-editorial font-bold text-lg shadow-sm transform group-hover:-rotate-3 transition-transform">
              PM
            </div>
            <div className="flex flex-col">
              <span className="font-serif-editorial text-xl font-bold tracking-tight text-[#2D1E18]">
                Pooja Matrubai
              </span>
              <span className="font-handwritten text-sm text-[#8C6E63] -mt-1 flex items-center gap-1">
                design archive <Heart className="w-3 h-3 text-[#E84393] fill-[#E84393]" />
              </span>
            </div>
          </a>

          {/* Stationery Paper Strip Nav Bar (Desktop) */}
          <nav className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full bg-[#F4EFE6] border border-[#2D1E18]/15 shadow-sm">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`px-4 py-1.5 rounded-full text-xs font-mono-tech tracking-wider uppercase transition-all duration-300 ${
                    isActive
                      ? 'bg-[#2D1E18] text-[#FAF7F2] font-semibold shadow-sm -rotate-1'
                      : 'text-[#6E5B54] hover:text-[#2D1E18] hover:bg-white/60'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Primary Action & Mobile Button */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              data-cursor="LINK"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono-tech uppercase tracking-wider font-bold text-[#2D1E18] bg-[#D8E8F2] hover:bg-[#C5DFEF] border border-[#2D1E18]/20 shadow-sm transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#2D1E18]" />
              Let's Connect
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-[#F4EFE6] border border-[#2D1E18]/20 text-[#2D1E18]"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[72px] bg-[#FAF7F2] border-b-2 border-dashed border-[#2D1E18]/20 p-6 space-y-4 shadow-2xl animate-fadeIn">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-mono-tech uppercase tracking-wider border ${
                  activeSection === link.id
                    ? 'bg-[#2D1E18] text-[#FAF7F2] font-semibold'
                    : 'bg-[#F4EFE6] border-[#2D1E18]/10 text-[#6E5B54]'
                }`}
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 text-center py-3 rounded-xl text-xs font-mono-tech uppercase font-bold text-[#2D1E18] bg-[#D8E8F2]"
            >
              Let's Connect
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
