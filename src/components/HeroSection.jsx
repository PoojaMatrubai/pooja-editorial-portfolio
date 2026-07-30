import React from 'react';
import { ArrowDownRight, FileText, Sparkles, Heart, Star, Compass } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-grid-paper">
      {/* Decorative Washi Tapes */}
      <div className="washi-tape washi-tape-pink top-16 left-12 w-32 -rotate-6 hidden lg:block" />
      <div className="washi-tape washi-tape-lavender top-28 right-16 w-36 rotate-12 hidden lg:block" />

      {/* Floating Sparkles & Doodles */}
      <div className="absolute top-24 left-1/4 text-2xl animate-float opacity-80 select-none">✨</div>
      <div className="absolute top-44 right-1/4 text-xl animate-float opacity-70 select-none" style={{ animationDelay: '1s' }}>🌸</div>
      <div className="absolute bottom-28 left-16 text-3xl animate-float opacity-75 select-none" style={{ animationDelay: '2s' }}>⭐</div>

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines & Editorial Copy */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Handwritten Greeting Note */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#FEF5D0] border border-[#EBE1B5] rounded-full shadow-sm -rotate-2 transform hover:rotate-0 transition-transform">
              <span className="font-handwritten text-xl text-[#1C1B1F]">hello! nice to meet you ♡</span>
              <span className="animate-bounce text-sm">👋</span>
            </div>

            {/* Oversized Editorial Heading */}
            <div className="space-y-2">
              <h1 className="font-serif-editorial text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-[#1C1B1F] leading-none">
                Pooja A<span className="text-[#6C5CE7]">.</span>
              </h1>
              <p className="font-serif-editorial text-2xl sm:text-3xl italic text-[#5E5B68] font-normal">
                Designing digital magic
              </p>
            </div>

            {/* Bio Paragraph */}
            <p className="text-base sm:text-lg text-[#5E5B68] max-w-xl leading-relaxed font-normal">
              I turn intricate problems into intuitive, scalable experiences that people genuinely enjoy using.
            </p>

            {/* CTAs */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="group relative inline-flex items-center gap-3 px-7 py-3.5 bg-[#1C1B1F] text-[#FAFAFA] rounded-2xl font-medium text-sm shadow-md hover:bg-[#6C5CE7] hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <span>View Featured Work</span>
                <ArrowDownRight className="w-4 h-4 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
              </a>

              <a
                href="/Pooja_A_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#FFFFFF] border border-[#E4E2EB] text-[#1C1B1F] rounded-2xl font-medium text-sm shadow-sm hover:border-[#6C5CE7] hover:bg-[#F3EFFC] transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <FileText className="w-4 h-4 text-[#6C5CE7]" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>

            {/* Micro Tag Pills */}
            <div className="pt-6 flex flex-wrap gap-2.5 text-xs text-[#5E5B68]">
              <span className="px-3 py-1 bg-[#EAE6F8]/80 rounded-full border border-[#D8D2E8]">
                📍 Bengaluru, India
              </span>
              <span className="px-3 py-1 bg-[#FCE7F0]/80 rounded-full border border-[#F2C9DC]">
                💼 Enterprise AI & Consumer UX
              </span>
              <span className="px-3 py-1 bg-[#E2EEDD]/80 rounded-full border border-[#C6DFC0]">
                🎓 MCA @ PES University
              </span>
            </div>
          </div>

          {/* Right Column: Tilted Polaroid ID Badge & Cutout */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group">
              {/* Decorative Speech Bubble */}
              <div className="absolute -top-10 -left-6 z-30 bg-[#FFFFFF] border-2 border-[#1C1B1F] rounded-2xl px-4 py-2 shadow-lg -rotate-6 animate-bounce">
                <p className="font-handwritten text-xl font-bold text-[#1C1B1F] flex items-center gap-1">
                  hello! <Heart className="w-4 h-4 text-[#E84393] fill-[#E84393]" />
                </p>
                <div className="absolute -bottom-2 left-6 w-3 h-3 bg-white border-r-2 border-b-2 border-[#1C1B1F] rotate-45"></div>
              </div>

              {/* Polaroid Photocard Frame */}
              <div className="polaroid-card rotate-3 group-hover:rotate-0 w-80 sm:w-88 rounded-2xl relative">
                {/* Lanyard Ring Top Accent */}
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-6 border-4 border-[#6C5CE7] rounded-t-full z-20 bg-white"></div>
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#6C5CE7] rounded-full z-20"></div>

                {/* Main Photo Display */}
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-gradient-to-br from-[#FCE7F0] via-[#EAE6F8] to-[#FEF5D0] p-2.5 border border-[#EAE6F8] shadow-inner">
                  <div className="w-full h-full rounded-lg overflow-hidden relative group/img bg-white">
                    <img
                      src="/assets/pooja-hero.jpg"
                      alt="Pooja A."
                      className="w-full h-full object-cover object-top transform group-hover/img:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-40 pointer-events-none"></div>
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-white z-10 pointer-events-none">
                      <span className="px-2 py-0.5 bg-black/40 backdrop-blur-md rounded text-[10px] uppercase font-semibold tracking-wider border border-white/20">
                        UI/UX Designer
                      </span>
                      <span className="text-[10px] font-mono opacity-90">PA ✨</span>
                    </div>
                  </div>
                </div>

                {/* Polaroid Bottom Scribble */}
                <div className="pt-4 pb-1 text-center">
                  <p className="font-handwritten text-2xl text-[#1C1B1F] tracking-wide">
                    Pooja's Creative Pass ✨
                  </p>
                  <p className="text-[10px] uppercase tracking-widest text-[#5E5B68] font-mono mt-0.5">
                    ID: PA-2026 • BENGALURU
                  </p>
                </div>
              </div>

              {/* Decorative Star Badge Behind Polaroid */}
              <div className="absolute -bottom-6 -right-6 z-20 w-16 h-16 bg-[#FEF5D0] border-2 border-[#1C1B1F] rounded-full flex items-center justify-center rotate-12 shadow-md hover:rotate-45 transition-transform cursor-pointer">
                <span className="font-handwritten text-sm font-bold text-[#1C1B1F]">100% ✨</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
