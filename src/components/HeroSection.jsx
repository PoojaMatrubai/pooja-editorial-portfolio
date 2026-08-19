import React from 'react';
import { ArrowDownRight, FileText, Sparkles, Heart, Star, MapPin, Briefcase, GraduationCap } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen pt-36 pb-24 flex items-center justify-center overflow-hidden bg-polka-dots-light">
      
      {/* Background Washi Tape Accents */}
      <div className="washi-tape-strip washi-tape-pink top-20 left-12 w-36 -rotate-6 hidden lg:block" />
      <div className="washi-tape-strip washi-tape-blue top-28 right-16 w-40 rotate-12 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Editorial Magazine Cover Headline */}
          <div className="lg:col-span-6 space-y-8 text-left">
            
            {/* Handwritten Greeting Stamp */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-[#FEF7D8] border border-[#2D1E18]/20 rounded-full shadow-sm -rotate-2 transform hover:rotate-0 transition-transform">
              <span className="font-handwritten text-xl text-[#2D1E18]">
                hello! welcome to my digital archive ♡
              </span>
              <span className="text-sm">🌸</span>
            </div>

            {/* Oversized Editorial Heading */}
            <div className="space-y-3">
              <div className="relative inline-block">
                <h1 className="font-serif-editorial text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-[#2D1E18] leading-none">
                  Pooja
                </h1>
                <span className="absolute -top-3 -right-6 text-pink-400 text-2xl animate-pulse">✨</span>
              </div>

              <div className="flex items-baseline gap-3">
                <h1 className="font-serif-editorial text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-[#2D1E18] leading-none">
                  Matrubai
                </h1>
                <span className="font-handwritten text-3xl text-[#E84393]">♡</span>
              </div>

              <p className="font-serif-editorial text-2xl sm:text-4xl text-[#3D271D] leading-tight pt-2">
                Designing digital{' '}
                <span className="font-handwritten text-4xl sm:text-6xl text-[#E84393] underline decoration-[#F4D8E1] decoration-4 underline-offset-8 inline-block transform -rotate-1 font-bold">
                  magic
                </span>
              </p>
            </div>

            {/* Bio Paragraph */}
            <p className="text-base sm:text-lg text-[#6E5B54] max-w-xl leading-relaxed font-normal">
              {personalInfo.bio} A blend of user research, strategic interaction design, and editorial visual craftsmanship.
            </p>

            {/* Die-Cut Ticket CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                data-cursor="OPEN FILE ↗"
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-[#D8E8F2] hover:bg-[#C5DFEF] text-[#2D1E18] border-2 border-[#2D1E18] rounded-2xl font-mono-tech text-xs uppercase tracking-widest font-bold shadow-[4px_4px_0px_#2D1E18] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-200"
              >
                <span>Explore Design Archive</span>
                <ArrowDownRight className="w-4 h-4 text-[#2D1E18] group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
              </a>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="LINK"
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#FFFFFF] border-2 border-[#2D1E18] text-[#2D1E18] rounded-2xl font-mono-tech text-xs uppercase tracking-widest font-bold shadow-[4px_4px_0px_#2D1E18] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-200"
              >
                <FileText className="w-4 h-4 text-[#8C6E63]" />
                <span>Resume (PDF)</span>
              </a>
            </div>

            {/* Micro Tag Pills */}
            <div className="pt-4 flex flex-wrap gap-3 text-xs font-mono-tech text-[#6E5B54]">
              <span className="px-3.5 py-1.5 bg-[#FAF7F2] rounded-full border border-[#2D1E18]/15 shadow-sm">
                📍 {personalInfo.location}
              </span>
              <span className="px-3.5 py-1.5 bg-[#F4D8E1] rounded-full border border-[#2D1E18]/15 shadow-sm text-[#2D1E18] font-semibold">
                💼 Enterprise AI & Consumer UX
              </span>
              <span className="px-3.5 py-1.5 bg-[#FEF7D8] rounded-full border border-[#2D1E18]/15 shadow-sm">
                🎓 MCA @ PES University
              </span>
            </div>

          </div>

          {/* Right Column: Retro Pink Sony Cyber-shot Camera Image with Framed Face & Neck Portrait */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative group w-full max-w-[480px]">
              
              {/* Top Blue Washi Tape holding top center of camera */}
              <div className="washi-tape-strip washi-tape-blue -top-4 left-1/3 -translate-x-1/2 w-32 -rotate-1 z-30 opacity-95" />

              {/* Speech Bubble Sticker (Top Right of Camera) */}
              <div className="absolute -top-5 -right-1 z-30 px-3 py-1.5 bg-white border-2 border-[#2D1E18] rounded-2xl shadow-sm rotate-6 flex items-center justify-center">
                <Heart className="w-4 h-4 text-[#E84393] fill-[#E84393]" />
              </div>

              {/* Camera Container Layer */}
              <div className="relative w-full rounded-[28px] shadow-[12px_18px_35px_rgba(45,30,24,0.22)] group-hover:shadow-[16px_22px_45px_rgba(45,30,24,0.3)] -rotate-2 group-hover:rotate-0 group-hover:-translate-y-1.5 transition-all duration-300">
                
                {/* 1. Camera Base Image Frame */}
                <img
                  src="/assets/pink-camera-frame.jpg"
                  alt="Sony Cyber-shot Digital Camera"
                  className="w-full h-auto block relative z-10 pointer-events-none rounded-[28px]"
                />

                {/* 2. Pooja's Portrait inside LCD Screen Area (Framed to clearly show face & neck object-[center_20%]) */}
                <div className="absolute top-[16.5%] left-[7.2%] w-[58.8%] h-[71%] z-20 overflow-hidden bg-black rounded-[4px]">
                  <img
                    src="/assets/pooja-hero.jpg"
                    alt="Pooja Matrubai"
                    className="w-full h-full object-cover object-[center_20%] filter saturate-105 group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* LCD Screen On-HUD Overlays */}
                  <div className="absolute top-2 left-2.5 right-2.5 flex items-center justify-between text-[10px] font-mono-tech text-white/90 drop-shadow-md z-30 pointer-events-none">
                    <div className="flex items-center gap-1 bg-black/40 px-1.5 py-0.5 rounded border border-white/20">
                      <div className="w-3.5 h-2 border border-white rounded-xs flex items-center p-0.5">
                        <div className="w-full h-full bg-emerald-400 rounded-xs" />
                      </div>
                    </div>
                    <span className="bg-black/40 px-2 py-0.5 rounded border border-white/20 font-bold">
                      001 / 124
                    </span>
                  </div>

                  {/* Vintage Date Stamp */}
                  <div className="absolute bottom-2 right-2.5 text-[10px] font-mono-tech text-amber-400 font-bold tracking-widest drop-shadow z-30 pointer-events-none">
                    '24 05 20
                  </div>
                </div>

              </div>

              {/* Bottom Left Soft Blue Flower Sticker */}
              <div className="absolute -bottom-4 -left-4 z-30 w-12 h-12 flex items-center justify-center text-3xl transform -rotate-12 pointer-events-none">
                🌸
              </div>

              {/* Handwritten Note Annotation & Arrow Under Camera */}
              <div className="pt-5 text-right pr-4 space-y-2">
                <p className="font-handwritten text-2xl text-[#2D1E18] font-bold inline-flex items-center gap-1.5">
                  <span className="text-xl">⤵</span> passionate about people & pixels ♡
                </p>

                {/* Taped Stamp Badge Below the Handwritten Text */}
                <div className="flex justify-end pt-1">
                  <div className="px-4 py-2 bg-[#F4D8E1] border-2 border-[#2D1E18] rounded-xl shadow-md rotate-2 inline-flex flex-col text-left">
                    <span className="text-[10px] font-mono-tech font-bold text-[#2D1E18] leading-tight">
                      DESIGNER ♡
                    </span>
                    <span className="text-[10px] font-mono-tech font-bold text-[#2D1E18] leading-tight">
                      & DREAMER ♡
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
