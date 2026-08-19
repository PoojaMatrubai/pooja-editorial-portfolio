import React, { useState } from 'react';
import { Award, BookOpen, Coffee, Sparkles, MapPin, Calendar, Globe, FileText, ArrowUpRight, GraduationCap, Quote, Heart } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import CertificateModal from './CertificateModal';

export default function AboutBoardSection() {
  const [selectedDocument, setSelectedDocument] = useState(null);

  return (
    <section id="about" className="py-32 bg-[#2D1E18] relative overflow-hidden bg-polka-dots-dark text-[#FAF7F2]">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#3D271D] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FAF7F2]/10 border border-[#FAF7F2]/20">
            <Sparkles className="w-3.5 h-3.5 text-[#F4D8E1]" />
            <span className="text-xs font-mono-tech text-[#FAF7F2] uppercase tracking-widest font-semibold">
              Designer Profile & Journal
            </span>
          </div>
          <h2 className="font-serif-editorial text-4xl sm:text-6xl font-bold tracking-tight text-[#FAF7F2]">
            About Me & Philosophy<span className="text-[#D8E8F2]">.</span>
          </h2>
          <p className="text-[#D2C4BC] text-base sm:text-lg">
            A look into my background, academic credentials, design rituals, and core principles.
          </p>
        </div>

        {/* Magazine Spread Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Taped Polaroid Passport Card (Col 4) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-3xl bg-[#3D271D] border-2 border-[#FAF7F2]/20 shadow-2xl space-y-6 relative">
              
              {/* Taped Washi Strips */}
              <div className="washi-tape-strip washi-tape-pink -top-3 left-1/2 -translate-x-1/2 w-32 -rotate-1 z-20" />

              <div className="text-center pt-4">
                <div className="w-32 h-32 mx-auto mb-4 rounded-2xl bg-[#FAF7F2] p-1.5 shadow-xl relative group rotate-2 hover:rotate-0 transition-transform">
                  <div className="w-full h-full rounded-xl overflow-hidden bg-zinc-900">
                    <img
                      src="/assets/pooja-about.jpg"
                      alt="Pooja Matrubai"
                      className="w-full h-full object-cover object-[65%_35%] scale-110 group-hover:scale-125 transition-transform duration-500"
                    />
                  </div>
                </div>
                <h3 className="font-serif-editorial text-2xl font-bold text-[#FAF7F2]">Pooja Matrubai</h3>
                <p className="font-handwritten text-xl text-[#F4D8E1] mt-0.5">
                  UI/UX & Product Designer
                </p>
              </div>

              {/* Personal Meta Details */}
              <div className="space-y-3 text-xs font-mono-tech border-y border-[#FAF7F2]/15 py-4 text-[#D2C4BC]">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[#D2C4BC]">
                    <Calendar className="w-3.5 h-3.5 text-[#F4D8E1]" /> DOB:
                  </span>
                  <span className="font-bold text-[#FAF7F2]">{personalInfo.dob}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[#D2C4BC]">
                    <MapPin className="w-3.5 h-3.5 text-[#D8E8F2]" /> Location:
                  </span>
                  <span className="font-bold text-[#FAF7F2]">{personalInfo.location}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[#D2C4BC]">
                    <Award className="w-3.5 h-3.5 text-[#FEF7D8]" /> Current Role:
                  </span>
                  <span className="font-bold text-[#FAF7F2]">UI/UX Design Intern</span>
                </div>
              </div>

              {/* Spoken Languages */}
              <div className="space-y-3">
                <p className="text-xs font-mono-tech uppercase tracking-wider text-[#D2C4BC] flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-[#D8E8F2]" /> Spoken Languages:
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {personalInfo.languages.map((lang, idx) => (
                    <div 
                      key={idx} 
                      className={`p-2.5 rounded-xl border text-xs font-mono-tech ${
                        lang.level.toLowerCase().includes('mother') 
                          ? 'bg-[#F4D8E1] text-[#2D1E18] border-[#2D1E18] font-bold' 
                          : 'bg-[#FAF7F2]/10 border-[#FAF7F2]/15 text-[#D2C4BC]'
                      }`}
                    >
                      <p className="font-bold">{lang.name}</p>
                      <p className="text-[10px] opacity-80">{lang.level}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Design Philosophy Quote & Academic Dossiers (Col 8) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Design Philosophy Quote Paper Banner */}
            <div className="p-8 rounded-3xl bg-[#FAF7F2] text-[#2D1E18] border-2 border-[#2D1E18] shadow-2xl relative overflow-hidden">
              <Quote className="absolute -top-4 -right-4 w-28 h-28 text-[#2D1E18]/5 pointer-events-none" />
              <div className="space-y-3 relative z-10">
                <span className="text-xs font-mono-tech text-[#8C6E63] uppercase tracking-widest font-bold">
                  DESIGN PHILOSOPHY
                </span>
                <p className="font-serif-editorial text-3xl sm:text-4xl italic text-[#2D1E18] leading-tight">
                  "{personalInfo.designPhilosophy}"
                </p>
                <p className="text-sm text-[#52372A] font-normal leading-relaxed">
                  Every product interaction should communicate clarity, evoke delight, and balance tactile aesthetic beauty with rigorous usability.
                </p>
              </div>
            </div>

            {/* Academic Credentials Dossier Cards */}
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#FAF7F2]/15 pb-3">
                <h3 className="font-serif-editorial text-2xl font-bold text-[#FAF7F2] flex items-center gap-2">
                  <GraduationCap className="w-6 h-6 text-[#D8E8F2]" /> Academic Credentials
                </h3>
                <span className="text-xs font-mono-tech text-[#D2C4BC]">Official Transcripts</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {personalInfo.education.map((edu) => (
                  <div
                    key={edu.id}
                    className="p-6 rounded-2xl bg-[#3D271D] border border-[#FAF7F2]/20 hover:border-[#F4D8E1] transition-all duration-300 space-y-4 group"
                  >
                    <div className="flex items-start justify-between">
                      <span className="px-3 py-1 rounded-full bg-[#FAF7F2]/10 border border-[#FAF7F2]/15 text-xs font-mono-tech text-[#F4D8E1]">
                        {edu.period}
                      </span>
                      <span className="text-xs font-mono-tech text-[#FEF7D8] font-bold">
                        {edu.score}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-serif-editorial text-xl font-bold text-[#FAF7F2] group-hover:text-[#F4D8E1] transition-colors">
                        {edu.degree}
                      </h4>
                      <p className="text-xs text-[#D2C4BC] font-mono-tech mt-1">
                        {edu.institution}
                      </p>
                    </div>

                    {/* View Certificate Document Button */}
                    {edu.document && (
                      <button
                        onClick={() => setSelectedDocument(edu.document)}
                        data-cursor="OPEN"
                        className="w-full py-2.5 px-4 rounded-xl bg-[#FAF7F2] hover:bg-[#D8E8F2] text-[#2D1E18] text-xs font-mono-tech uppercase font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
                      >
                        <FileText className="w-4 h-4 text-[#2D1E18]" />
                        <span>Inspect Official Degree</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Degree Certificate Modal */}
      {selectedDocument && (
        <CertificateModal
          document={selectedDocument}
          onClose={() => setSelectedDocument(null)}
        />
      )}
    </section>
  );
}
