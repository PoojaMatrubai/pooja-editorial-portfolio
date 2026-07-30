import React, { useState } from 'react';
import { Sparkles, Layers, Star, CheckCircle } from 'lucide-react';
import { skillsList } from '../data/portfolioData';

export default function SkillsStickersSection() {
  const [activeSticker, setActiveSticker] = useState(null);

  return (
    <section id="skills" className="py-24 bg-[#FAFAFA] relative overflow-hidden">
      {/* Background Dot Pattern */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      {/* Decorative Washi Tapes */}
      <div className="washi-tape washi-tape-green top-10 left-16 w-36 rotate-3 hidden md:block" />
      <div className="washi-tape washi-tape-pink bottom-12 right-20 w-40 -rotate-2 hidden md:block" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FEF5D0] rounded-full border border-[#EBE1B5]">
            <span className="font-handwritten text-lg text-[#1C1B1F]">desktop sticker pack ♡</span>
          </div>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl font-bold tracking-tight text-[#1C1B1F]">
            Software & Skills Sticker Wall
          </h2>
          <p className="text-sm sm:text-base text-[#5E5B68] max-w-xl mx-auto font-normal">
            No boring progress bars here! Click or hover over my tool stickers to inspect proficiency and creative applications.
          </p>
        </div>

        {/* Sticker Wall Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {skillsList.map((skill, index) => {
            const rotations = ['-rotate-3', 'rotate-2', '-rotate-6', 'rotate-4', '-rotate-2', 'rotate-3', '-rotate-4', 'rotate-6'];
            const rotClass = rotations[index % rotations.length];

            return (
              <div 
                key={skill.name}
                onMouseEnter={() => setActiveSticker(skill.name)}
                onMouseLeave={() => setActiveSticker(null)}
                className={`relative group bg-white p-6 rounded-3xl border border-[#E4E2EB] shadow-md hover:shadow-2xl transition-all duration-300 transform ${rotClass} hover:rotate-0 hover:-translate-y-2 cursor-pointer select-none`}
              >
                {/* Simulated Glossy Die-Cut Border Accent */}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-xs">
                  ✨
                </div>

                <div className="flex flex-col items-center text-center space-y-3">
                  {/* Tool Emoji Icon Badge */}
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-sm border border-black/5"
                    style={{ backgroundColor: `${skill.color}15` }}
                  >
                    {skill.icon}
                  </div>

                  <div>
                    <h3 className="font-serif-editorial text-xl font-bold text-[#1C1B1F]">
                      {skill.name}
                    </h3>
                    <p className="text-[11px] text-[#5E5B68] font-medium mt-0.5">
                      {skill.category}
                    </p>
                  </div>

                  {/* Level Tag Pill */}
                  <span 
                    className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full border"
                    style={{ 
                      backgroundColor: `${skill.color}15`, 
                      borderColor: `${skill.color}40`,
                      color: '#1C1B1F'
                    }}
                  >
                    {skill.level}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Extra Note Box */}
        <div className="mt-16 text-center">
          <div className="inline-block p-4 bg-white rounded-2xl border border-[#E4E2EB] shadow-sm max-w-lg mx-auto">
            <p className="font-handwritten text-xl text-[#6C5CE7] flex items-center justify-center gap-2">
              <Star className="w-4 h-4 fill-[#FEF5D0] text-[#D97706]" /> Always exploring new design tools & motion libraries ♡
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
