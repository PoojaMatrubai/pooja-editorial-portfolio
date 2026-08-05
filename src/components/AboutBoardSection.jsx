import React, { useState } from 'react';
import { Award, BookOpen, Coffee, Music, Sparkles, MapPin, Calendar, Heart, Globe, Code, FileText, ExternalLink } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import CertificateModal from './CertificateModal';

export default function AboutBoardSection() {
  const [selectedDocument, setSelectedDocument] = useState(null);

  return (
    <section id="about" className="py-24 bg-[#FAFAFA] relative overflow-hidden">
      {/* Background Subtle Grid & Washi Tapes */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />
      <div className="washi-tape washi-tape-green top-12 left-10 w-40 rotate-3 hidden md:block" />
      <div className="washi-tape washi-tape-pink bottom-16 right-12 w-44 -rotate-6 hidden md:block" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EAE6F8] rounded-full border border-[#D8D2E8]">
            <span className="font-handwritten text-lg text-[#1C1B1F]">curated pinboard ♡</span>
          </div>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl font-bold tracking-tight text-[#1C1B1F]">
            About Me & My Scrapbook
          </h2>
          <p className="text-sm sm:text-base text-[#5E5B68] max-w-xl mx-auto font-normal">
            A glance into my background, academic achievements, tools of choice, and design rituals.
          </p>
        </div>

        {/* Information Board Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Card 1: Polaroid ID Lanyard Badge (Col 4) */}
          <div className="md:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-[#E4E2EB] shadow-md relative group transform hover:-translate-y-1 transition-all duration-300">
              <div className="washi-tape washi-tape-lavender -top-3 left-1/2 -translate-x-1/2 w-32 -rotate-1" />
              
              <div className="text-center pt-3 pb-4">
                <div className="w-28 h-28 mx-auto mb-3 rounded-full bg-gradient-to-tr from-[#6C5CE7] via-[#E84393] to-[#FEF5D0] p-1 shadow-md border border-[#F2C9DC] relative group/avatar">
                  <div className="w-full h-full rounded-full overflow-hidden bg-white">
                    <img
                      src="/assets/pooja-about.jpg"
                      alt="Pooja A."
                      className="w-full h-full object-cover object-[65%_35%] scale-125 transform group-hover/avatar:scale-135 transition-transform duration-500"
                    />
                  </div>
                </div>
                <h3 className="font-serif-editorial text-2xl font-bold text-[#1C1B1F]">Pooja A.</h3>
                <p className="font-handwritten text-xl text-[#E84393]">or : Pooja Matrubai</p>
              </div>

              <div className="space-y-3 text-xs border-t border-b border-[#F0EDF5] py-4 my-2 text-[#5E5B68]">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-[#6C5CE7]" /> Date of Birth:
                  </span>
                  <span className="font-semibold text-[#1C1B1F]">{personalInfo.dob}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#E84393]" /> Location:
                  </span>
                  <span className="font-semibold text-[#1C1B1F]">{personalInfo.location}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Award className="w-3.5 h-3.5 text-[#10B981]" /> Current Role:
                  </span>
                  <span className="font-semibold text-[#1C1B1F]">UI/UX Design Intern</span>
                </div>
              </div>

              {/* Spoken Languages Badges */}
              <div className="pt-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5E5B68] mb-2 flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-[#6C5CE7]" /> Languages I Speak:
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {personalInfo.languages.map((lang, idx) => (
                    <div 
                      key={idx} 
                      className={`flex items-center gap-2 p-2 rounded-xl border ${
                        lang.level.toLowerCase().includes('mother') 
                          ? 'bg-[#FEF5D0] border-[#EBE1B5]' 
                          : 'bg-[#FAFAFA] border-[#E4E2EB]'
                      }`}
                    >
                      <span className="text-sm">{lang.level.toLowerCase().includes('mother') ? '👑' : '🌸'}</span>
                      <div>
                        <p className="text-xs font-bold text-[#1C1B1F]">{lang.name}</p>
                        <p className="text-[10px] text-[#5E5B68] font-medium">{lang.level}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Fun Facts Card */}
            <div className="bg-[#FEF5D0]/70 p-5 rounded-2xl border border-[#EBE1B5] shadow-sm space-y-3 transform rotate-1 hover:rotate-0 transition-transform">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1C1B1F]">
                <Sparkles className="w-4 h-4 text-[#D97706]" /> Studio Rituals & Stats
              </div>
              <div className="space-y-2 text-xs text-[#1C1B1F]">
                <div className="flex items-center justify-between p-2 bg-white/80 rounded-lg">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Coffee className="w-3.5 h-3.5 text-[#854D0E]" /> Coffee Intake:
                  </span>
                  <span className="font-bold text-[#854D0E]">{personalInfo.coffeeCount} cups</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-white/80 rounded-lg">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Music className="w-3.5 h-3.5 text-[#9333EA]" /> Music Playlist:
                  </span>
                  <span className="font-bold text-[#9333EA]">{personalInfo.musicPreference}</span>
                </div>
                <div className="p-2.5 bg-white/80 rounded-lg text-center">
                  <span className="text-[11px] text-[#5E5B68] block">Favorite Principle</span>
                  <span className="font-serif-editorial text-sm font-bold italic text-[#1C1B1F]">
                    "{personalInfo.designPhilosophy}"
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2 & 3: Bio & Education Grid (Col 8) */}
          <div className="md:col-span-8 space-y-8">
            
            {/* Bio Card with Newspaper/Magazine Styling */}
            <div className="bg-white p-8 rounded-3xl border border-[#E4E2EB] shadow-md relative">
              <div className="washi-tape washi-tape-pink -top-3 right-8 w-36 rotate-2" />
              
              <div className="space-y-4">
                <span className="font-handwritten text-2xl text-[#6C5CE7]">my journey so far...</span>
                <p className="text-base text-[#1C1B1F] leading-relaxed">
                  {personalInfo.bio}
                </p>
                <p className="text-sm text-[#5E5B68] leading-relaxed">
                  Currently interning at <strong className="text-[#1C1B1F] font-semibold">TransOrg Analytics</strong>, I specialize in taking dense data platforms, AI engine outputs, and multi-step enterprise workflows, and shaping them into smooth, intuitive user journeys.
                </p>
              </div>
            </div>

            {/* Education Cards Grid */}
            <div className="space-y-4">
              <h3 className="font-serif-editorial text-2xl font-bold text-[#1C1B1F] flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#6C5CE7]" /> Education & Degrees
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {personalInfo.education.map((edu, idx) => (
                  <div 
                    key={idx} 
                    className="p-6 bg-white rounded-2xl border border-[#E4E2EB] shadow-sm hover:border-[#6C5CE7] hover:shadow-md transition-all duration-300 relative group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold px-2.5 py-1 bg-[#EAE6F8] text-[#6C5CE7] rounded-full inline-block">
                          {edu.period}
                        </span>

                        {edu.document && (
                          <button
                            onClick={() => setSelectedDocument(edu.document)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6C5CE7] hover:text-[#5B4BC4] bg-[#F3EFFC] hover:bg-[#EAE6F8] px-2.5 py-1 rounded-lg border border-[#D8D2E8] transition-colors"
                            title="View official degree certificate"
                          >
                            <FileText className="w-3 h-3" />
                            <span>View Degree</span>
                          </button>
                        )}
                      </div>

                      <h4 
                        onClick={() => edu.document && setSelectedDocument(edu.document)}
                        className={`font-serif-editorial text-lg font-bold text-[#1C1B1F] group-hover:text-[#6C5CE7] transition-colors ${
                          edu.document ? 'cursor-pointer hover:underline' : ''
                        }`}
                      >
                        {edu.degree}
                      </h4>
                      <p className="text-xs text-[#5E5B68] mt-1 font-medium">{edu.institution}</p>
                    </div>
                    
                    <div className="mt-4 pt-3 border-t border-[#F0EDF5] flex items-center justify-between">
                      <span className="text-[11px] text-[#5E5B68]">Score</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold px-2 py-0.5 bg-[#E2EEDD] text-[#2D6A4F] rounded border border-[#C6DFC0]">
                          {edu.score}
                        </span>
                        {edu.document && (
                          <button
                            onClick={() => setSelectedDocument(edu.document)}
                            className="p-1 text-[#5E5B68] hover:text-[#6C5CE7] transition-colors"
                            aria-label={`View certificate for ${edu.degree}`}
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certificate Modal Lightbox */}
            {selectedDocument && (
              <CertificateModal 
                document={selectedDocument} 
                onClose={() => setSelectedDocument(null)} 
              />
            )}

            {/* Current Role Spotlight Banner */}
            <div className="p-6 bg-gradient-to-r from-[#FCE7F0]/60 via-[#EAE6F8]/60 to-[#FEF5D0]/60 rounded-2xl border border-[#E4E2EB] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
              <div className="space-y-1 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-white text-[#1C1B1F] text-[11px] font-bold rounded-full border border-[#E4E2EB]">
                  <span className="w-2 h-2 bg-[#10B981] rounded-full animate-ping"></span>
                  Active Internship (2026)
                </div>
                <h4 className="font-serif-editorial text-xl font-bold text-[#1C1B1F]">
                  UI/UX Design Intern @ TransOrg Analytics
                </h4>
                <p className="text-xs text-[#5E5B68]">
                  Designing intuitive AI dashboards, developer design systems, and workflow automation apps.
                </p>
              </div>

              <a 
                href="#work" 
                className="px-4 py-2.5 bg-[#1C1B1F] text-white text-xs font-semibold rounded-xl hover:bg-[#6C5CE7] transition-colors whitespace-nowrap shadow-sm"
              >
                Explore Projects →
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
