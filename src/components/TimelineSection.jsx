import React from 'react';
import { Briefcase, GraduationCap, Trophy, Sparkles, MapPin, Calendar, Bookmark } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function TimelineSection() {
  const milestones = [
    {
      id: 'transorg',
      type: 'work',
      title: 'UI/UX Design Intern',
      organization: 'TransOrg Analytics',
      period: 'Jan 2026 — July 2026',
      location: 'Bengaluru, India',
      description: 'Worked on enterprise AI products, designing intuitive interfaces, multi-modal telemetry dashboards, and unifying 14+ internal tools into a cohesive Figma design system.',
      badge: 'Enterprise AI & Analytics',
      tagBg: 'bg-[#F4D8E1]',
      icon: Briefcase,
    },
    {
      id: 'mca',
      type: 'education',
      title: 'Masters of Computer Applications (MCA)',
      organization: 'PES University, Bengaluru',
      period: '2024 — 2026',
      location: 'Bengaluru, India',
      description: 'Advanced computer science, web application architecture, and human-computer interaction. Graduated with a 8.03 CGPA.',
      badge: 'Academic Distinction',
      tagBg: 'bg-[#D8E8F2]',
      icon: GraduationCap,
    },
    {
      id: 'near-hackathon',
      type: 'hackathon',
      title: 'Pitched Live @ Parallax Hackathon',
      organization: 'NEAR Location Discovery App',
      period: '30-Hour Sprint (2025)',
      location: 'Bengaluru, India',
      description: 'Designed an end-to-end location discovery product under extreme 30-hour time constraints, creating user flows, high-fidelity Figma screens, and a reusable design system.',
      badge: '30-hr Design Hackathon',
      tagBg: 'bg-[#FEF7D8]',
      icon: Trophy,
    },
    {
      id: 'bca',
      type: 'education',
      title: 'Bachelor of Computer Applications (BCA)',
      organization: "St. Joseph's College / Bengaluru City University",
      period: '2021 — 2024',
      location: 'Bengaluru, India',
      description: 'Core foundation in software engineering, frontend technologies, database management, and UI design principles. Awarded CGPA: 9.0 (A++ Grade).',
      badge: 'CGPA 9.0 (A++)',
      tagBg: 'bg-[#EAE6F8]',
      icon: GraduationCap,
    },
  ];

  return (
    <section id="experience" className="py-32 bg-[#FAF7F2] relative overflow-hidden bg-polka-dots-light border-t border-[#2D1E18]/10">
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#D8E8F2] border border-[#2D1E18]/20 shadow-sm">
            <Bookmark className="w-4 h-4 text-[#2D1E18]" />
            <span className="text-xs font-mono-tech text-[#2D1E18] uppercase tracking-widest font-bold">
              Journal & Timeline Archive
            </span>
          </div>
          <h2 className="font-serif-editorial text-4xl sm:text-6xl font-bold tracking-tight text-[#2D1E18]">
            Experience & Journey<span className="text-[#8C6E63]">.</span>
          </h2>
          <p className="text-[#6E5B54] text-base sm:text-lg">
            My professional path across enterprise AI design, academic milestones, and rapid hackathon prototypes.
          </p>
        </div>

        {/* Vertical Journal Paper Strip Timeline */}
        <div className="relative border-l-2 border-dashed border-[#2D1E18]/30 ml-4 sm:ml-8 pl-6 sm:pl-12 space-y-12">
          {milestones.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div key={item.id} className="relative group">
                
                {/* Timeline Stamp Node */}
                <div className="absolute -left-[37px] sm:-left-[61px] top-1.5 w-7 h-7 rounded-full bg-[#2D1E18] text-[#FAF7F2] border-2 border-[#FAF7F2] shadow-md flex items-center justify-center group-hover:scale-125 transition-transform duration-300">
                  <IconComp className="w-3.5 h-3.5" />
                </div>

                {/* Journal Paper Strip Card */}
                <div className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-[#2D1E18] shadow-[5px_5px_0px_#2D1E18] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-200 space-y-4">
                  
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className={`px-3 py-1 rounded-full border border-[#2D1E18]/20 text-xs font-mono-tech font-bold uppercase text-[#2D1E18] ${item.tagBg}`}>
                      {item.badge}
                    </span>
                    <div className="flex items-center gap-4 text-xs font-mono-tech text-[#6E5B54]">
                      <span className="flex items-center gap-1.5 font-semibold">
                        <Calendar className="w-3.5 h-3.5 text-[#2D1E18]" /> {item.period}
                      </span>
                      <span className="flex items-center gap-1.5 hidden sm:flex">
                        <MapPin className="w-3.5 h-3.5 text-[#2D1E18]" /> {item.location}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#2D1E18]">
                      {item.title}
                    </h3>
                    <p className="text-sm font-mono-tech text-[#8C6E63] font-bold mt-1">
                      {item.organization}
                    </p>
                  </div>

                  <p className="text-sm text-[#52372A] leading-relaxed font-normal">
                    {item.description}
                  </p>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
