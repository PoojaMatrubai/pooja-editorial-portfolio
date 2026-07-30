import React from 'react';
import { Briefcase, Calendar, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function TimelineSection() {
  return (
    <section id="experience" className="py-24 bg-white relative overflow-hidden">
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid-paper opacity-40 pointer-events-none" />

      {/* Decorative Washi Tapes */}
      <div className="washi-tape washi-tape-lavender top-12 right-16 w-36 rotate-2 hidden md:block" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E2EEDD] rounded-full border border-[#C6DFC0]">
            <span className="font-handwritten text-lg text-[#1C1B1F]">scrapbook timeline ♡</span>
          </div>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl font-bold tracking-tight text-[#1C1B1F]">
            Work Experience & Milestones
          </h2>
          <p className="text-sm text-[#5E5B68] max-w-md mx-auto font-normal">
            A chronological look at my industry roles, team collaborations, and hands-on UX internships.
          </p>
        </div>

        {/* Timeline Path Stack */}
        <div className="relative border-l-2 border-dashed border-[#D8D2E8] ml-4 sm:ml-8 space-y-12 pl-6 sm:pl-10">
          
          {personalInfo.experience.map((exp, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline Pin Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-[#6C5CE7] border-4 border-white shadow-md flex items-center justify-center">
                <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
              </div>

              {/* Experience Scrapbook Card */}
              <div className="bg-[#FAFAFA] p-6 sm:p-8 rounded-3xl border border-[#E4E2EB] shadow-sm hover:shadow-lg transition-all duration-300 relative">
                <div className="washi-tape washi-tape-pink -top-3 left-6 w-32 -rotate-1" />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="px-3 py-1 bg-[#EAE6F8] text-[#6C5CE7] border border-[#D8D2E8] text-xs font-bold rounded-full inline-flex items-center gap-1.5 shadow-sm">
                        <Calendar className="w-3.5 h-3.5" /> {exp.period}
                      </span>
                      <span className="text-xs text-[#5E5B68] font-semibold flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#E84393]" /> {exp.location}
                      </span>
                    </div>
                    <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#1C1B1F] group-hover:text-[#6C5CE7] transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-base font-semibold text-[#6C5CE7] mt-0.5">
                      {exp.company}
                    </p>
                  </div>

                  <span className="px-3.5 py-1.5 bg-white border border-[#E4E2EB] text-xs font-bold text-[#1C1B1F] rounded-full self-start sm:self-auto shadow-sm">
                    Internship
                  </span>
                </div>

                <p className="text-sm text-[#5E5B68] leading-relaxed font-normal">
                  {exp.description}
                </p>

                {/* Key Achievements Bullet Checklist */}
                <div className="mt-4 pt-4 border-t border-[#F0EDF5] grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#1C1B1F]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" /> Enterprise AI Interfaces
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" /> Design System Systems
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" /> Developer Collaboration
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" /> User Flow Optimization
                  </div>
                </div>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
