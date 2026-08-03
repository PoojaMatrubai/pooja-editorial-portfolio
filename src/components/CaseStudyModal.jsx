import React, { useState } from 'react';
import { X, ExternalLink, CheckCircle, Layers, Users, Zap, Award, Compass, Sparkles, Smartphone, Coffee, AlertTriangle, Target } from 'lucide-react';

export default function CaseStudyModal({ project, onClose }) {
  if (!project) return null;

  const { fullDetails } = project;
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const hasGallery = project.gallery && project.gallery.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#1C1B1F]/60 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-4xl bg-[#FAFAFA] rounded-3xl border border-[#E4E2EB] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Editorial Bar */}
        <div className="sticky top-0 z-20 px-6 py-4 bg-[#FFFFFF]/90 backdrop-blur-md border-b border-[#E4E2EB] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-[#EAE6F8] text-[#6C5CE7] text-xs font-bold rounded-full">
              Editorial Case Study
            </span>
            <span className="text-xs text-[#5E5B68] font-mono">• {project.category}</span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#FAFAFA] hover:bg-[#F0EDF5] text-[#1C1B1F] transition-colors border border-[#E4E2EB]"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 sm:p-10 space-y-10 overflow-y-auto">

          {/* Header */}
          <div className="space-y-4 text-center sm:text-left">
            <span className="font-handwritten text-2xl text-[#E84393]">feature spread ♡</span>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl font-bold text-[#1C1B1F] leading-tight">
              {project.title}
            </h2>
            <p className="font-serif-editorial text-xl italic text-[#5E5B68]">
              {project.subtitle}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-2 justify-center sm:justify-start">
              {project.tags.map((tag, idx) => (
                <span key={idx} className="px-3 py-1 bg-[#FFFFFF] border border-[#E4E2EB] text-xs font-medium rounded-full text-[#1C1B1F]">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Large Project Visuals Banner (Single Image or Interactive Gallery) */}
          {hasGallery ? (
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden border border-[#E4E2EB] shadow-lg bg-[#0F0F12]">
                <img
                  key={activeGalleryIdx}
                  src={project.gallery[activeGalleryIdx].url}
                  alt={project.gallery[activeGalleryIdx].title}
                  className="w-full h-auto object-cover max-h-[520px] animate-fadeIn"
                />
                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#CCFF00]">
                      {project.gallery[activeGalleryIdx].title}
                    </span>
                    <p className="text-xs sm:text-sm text-gray-200 mt-0.5">
                      {project.gallery[activeGalleryIdx].caption}
                    </p>
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 bg-white/20 backdrop-blur-md rounded-full">
                    {activeGalleryIdx + 1} / {project.gallery.length}
                  </span>
                </div>
              </div>

              {/* Gallery Thumbnails Selector */}
              <div className="grid grid-cols-3 gap-3">
                {project.gallery.map((item, gIdx) => (
                  <button
                    key={gIdx}
                    onClick={() => setActiveGalleryIdx(gIdx)}
                    className={`relative rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                      activeGalleryIdx === gIdx
                        ? 'border-[#6C5CE7] ring-2 ring-[#6C5CE7]/30 scale-[1.02]'
                        : 'border-[#E4E2EB] opacity-70 hover:opacity-100 hover:border-[#1C1B1F]'
                    }`}
                  >
                    <img src={item.url} alt={item.title} className="w-full h-20 object-cover" />
                    <div className="absolute inset-0 bg-black/30 p-2 flex items-end">
                      <span className="text-[10px] font-bold text-white truncate drop-shadow-md">
                        {item.title}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="relative rounded-2xl overflow-hidden border border-[#E4E2EB] shadow-md bg-white">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-auto object-cover max-h-[480px]"
              />
            </div>
          )}

          {/* Quick Metadata Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 bg-white rounded-2xl border border-[#E4E2EB] text-center sm:text-left">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#5E5B68]">Client / Type</span>
              <p className="text-sm font-semibold text-[#1C1B1F] mt-0.5">{fullDetails.client}</p>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#5E5B68]">Role</span>
              <p className="text-sm font-semibold text-[#1C1B1F] mt-0.5">{fullDetails.role}</p>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#5E5B68]">Timeline</span>
              <p className="text-sm font-semibold text-[#1C1B1F] mt-0.5">{fullDetails.timeline}</p>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#5E5B68]">Category</span>
              <p className="text-sm font-bold text-[#6C5CE7] mt-0.5">{project.category.split('•')[0]}</p>
            </div>
          </div>

          {/* Overview & About Section */}
          {fullDetails.overview && (
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E4E2EB] space-y-4">
              <h3 className="font-serif-editorial text-2xl font-bold text-[#1C1B1F] flex items-center gap-2.5">
                <Users className="w-5 h-5 text-[#6C5CE7]" /> About the Project
              </h3>
              <p className="text-sm sm:text-base text-[#5E5B68] leading-relaxed">
                {fullDetails.overview}
              </p>

              {fullDetails.aboutPoints && (
                <div className="pt-2">
                  <p className="text-xs uppercase font-mono tracking-wider text-[#5E5B68] mb-3">The platform helps travelers:</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {fullDetails.aboutPoints.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-[#1C1B1F] bg-[#F8F7FC] p-3 rounded-xl border border-[#EAE6F8]">
                        <CheckCircle className="w-4 h-4 text-[#6C5CE7] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Design Goal */}
          {fullDetails.designGoal && (
            <div className="p-6 sm:p-8 bg-gradient-to-r from-[#1C1B1F] via-[#2A2833] to-[#1C1B1F] text-white rounded-2xl border border-[#3A3747] space-y-2 shadow-md">
              <span className="text-xs font-bold uppercase tracking-widest text-[#CCFF00] flex items-center gap-1.5">
                <Target className="w-4 h-4 text-[#CCFF00]" /> Design Goal
              </span>
              <p className="font-serif-editorial text-lg sm:text-xl font-medium text-white leading-relaxed">
                "{fullDetails.designGoal}"
              </p>
            </div>
          )}

          {/* The Challenge (if present) */}
          {fullDetails.challenge && (
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E4E2EB] space-y-3">
              <h3 className="font-serif-editorial text-2xl font-bold text-[#1C1B1F] flex items-center gap-2">
                <Zap className="w-5 h-5 text-[#E84393]" /> The Challenge
              </h3>
              <p className="text-sm sm:text-base text-[#5E5B68] leading-relaxed">
                {fullDetails.challenge}
              </p>
            </div>
          )}

          {/* UX Research & Pain Points */}
          {(fullDetails.researchText || fullDetails.research) && (
            <div className="bg-[#F8F7FC] p-6 sm:p-8 rounded-2xl border border-[#E4E2EB] space-y-6">
              <div className="space-y-3">
                <h3 className="font-serif-editorial text-2xl font-bold text-[#1C1B1F] flex items-center gap-2.5">
                  <Compass className="w-5 h-5 text-[#6C5CE7]" /> UX Research
                </h3>
                {fullDetails.researchText && (
                  <p className="text-sm sm:text-base text-[#3A3745] leading-relaxed">
                    {fullDetails.researchText}
                  </p>
                )}
                {fullDetails.research && (
                  <ul className="space-y-3 pt-2">
                    {fullDetails.research.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#3A3745]">
                        <span className="w-2 h-2 rounded-full bg-[#6C5CE7] shrink-0 mt-2" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Pain Points */}
              {fullDetails.painPoints && (
                <div className="pt-2 space-y-3">
                  <span className="text-xs uppercase font-mono tracking-wider text-[#E84393] font-bold flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-[#E84393]" /> Traveler Pain Points Identified
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {fullDetails.painPoints.map((point, idx) => (
                      <div key={idx} className="bg-white p-3.5 rounded-xl border border-[#F2C9DC]/60 flex items-start gap-2.5 shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E84393] shrink-0 mt-2" />
                        <span className="text-xs sm:text-sm text-[#1C1B1F] font-medium">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Key Features */}
          {fullDetails.keyFeatures && (
            <div className="bg-[#1C1B1F] text-white p-6 sm:p-8 rounded-2xl border border-[#33313B] space-y-6">
              <div className="space-y-1">
                <span className="font-handwritten text-lg text-[#CCFF00]">platform capabilities ✨</span>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
                  <Sparkles className="w-6 h-6 text-[#CCFF00]" /> Key Features
                </h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {fullDetails.keyFeatures.map((feat, idx) => (
                  <div key={idx} className="bg-white/10 hover:bg-white/15 p-3 rounded-xl border border-white/10 transition-colors text-center">
                    <span className="text-xs font-semibold text-white block">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key UX Decisions (for Lento & other projects) */}
          {fullDetails.keyDecisions && fullDetails.keyDecisions.length > 0 && (
            <div className="bg-[#FEF9F5] p-6 sm:p-8 rounded-2xl border border-[#F3E2D3] space-y-4">
              <h3 className="font-serif-editorial text-2xl font-bold text-[#1C1B1F] flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 text-[#D97706]" /> Key UX Decisions
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {fullDetails.keyDecisions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#1C1B1F] bg-white p-3.5 rounded-xl border border-[#F0DBC9]/60 shadow-sm">
                    <CheckCircle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Delivered & Focus Metadata Cards */}
          {(fullDetails.delivered || fullDetails.focus) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {fullDetails.delivered && (
                <div className="bg-[#EAE6F8]/60 p-6 rounded-2xl border border-[#D8D2E8] space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#6C5CE7] flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-[#6C5CE7]" /> Delivered
                  </span>
                  <p className="text-sm text-[#1C1B1F] leading-relaxed font-medium">
                    {fullDetails.delivered}
                  </p>
                </div>
              )}
              {fullDetails.focus && (
                <div className="bg-[#FEF5D0]/70 p-6 rounded-2xl border border-[#EBE1B5] space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#D97706] flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-[#D97706]" /> Focus
                  </span>
                  <p className="text-sm text-[#1C1B1F] leading-relaxed font-medium">
                    {fullDetails.focus}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Solutions Delivered */}
          {fullDetails.solution && fullDetails.solution.length > 0 && (
            <div className="bg-[#FEF5D0]/60 p-6 sm:p-8 rounded-2xl border border-[#EBE1B5] space-y-4">
              <h3 className="font-serif-editorial text-2xl font-bold text-[#1C1B1F] flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#854D0E]" /> UX Solutions & Artifacts
              </h3>
              <ul className="space-y-3">
                {fullDetails.solution.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#1C1B1F]">
                    <CheckCircle className="w-4 h-4 text-[#854D0E] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Impact Banner */}
          {fullDetails.impact && (
            <div className="p-6 bg-gradient-to-r from-[#EAE6F8] to-[#FCE7F0] rounded-2xl border border-[#E4E2EB] flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-widest text-[#6C5CE7]">Key Results & Validation</span>
                <p className="font-serif-editorial text-lg font-bold text-[#1C1B1F]">
                  {fullDetails.impact}
                </p>
              </div>
              <Award className="w-8 h-8 text-[#6C5CE7] hidden sm:block" />
            </div>
          )}

          {/* Experience Lento Section */}
          {(fullDetails.experienceLento || project.id === 'lento-caffe') && (
            <div className="p-8 sm:p-10 bg-gradient-to-br from-[#2D2422] via-[#1C1B1F] to-[#3B2D29] text-white rounded-3xl border border-[#4A3B37] shadow-xl space-y-6 relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-[#E84393]/20 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -left-10 -top-10 w-48 h-48 bg-[#6C5CE7]/20 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-2">
                <span className="font-handwritten text-xl text-[#F5D0A9] flex items-center gap-2">
                  <Coffee className="w-5 h-5 text-[#F5D0A9]" /> live prototype spread ♡
                </span>
                <h2 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-white">
                  Experience Lento
                </h2>
                <p className="text-sm sm:text-base text-[#D4C8C5] max-w-2xl leading-relaxed">
                  Immerse yourself in slow Italian coffee culture. Interact with the live Framer prototype across desktop and mobile devices.
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={fullDetails.experienceLento?.websiteUrl || "https://lentocaffe.framer.website/"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3.5 bg-[#F5D0A9] hover:bg-[#EAC098] text-[#1C1B1F] font-bold text-sm sm:text-base rounded-full shadow-lg transition-all duration-300 inline-flex items-center gap-2 transform hover:-translate-y-0.5"
                >
                  <span>View Live Prototype</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <a
                  href={fullDetails.experienceLento?.mobileUrl || "https://lentocaffe.framer.website/phone"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm rounded-full border border-white/20 transition-all duration-300 inline-flex items-center gap-2 backdrop-blur-sm"
                >
                  <Smartphone className="w-4 h-4 text-[#F5D0A9]" />
                  <span>Mobile Prototype ↗</span>
                </a>
              </div>
            </div>
          )}

          {/* Experience VYBE Section */}
          {(fullDetails.experienceVybe || project.id === 'vybe') && (
            <div className="p-8 sm:p-10 bg-gradient-to-br from-[#121215] via-[#1C1B1F] to-[#25242C] text-white rounded-3xl border border-[#33313B] shadow-xl space-y-6 relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-[#CCFF00]/15 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -left-10 -top-10 w-48 h-48 bg-[#6C5CE7]/20 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-2">
                <span className="font-handwritten text-xl text-[#CCFF00] flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#CCFF00]" /> live platform spread ✨
                </span>
                <h2 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-white">
                  Experience VYBE
                </h2>
                <p className="text-sm sm:text-base text-[#D4C8C5] max-w-2xl leading-relaxed">
                  Transform Reels into real trips. Explore the live interactive AI travel platform experience.
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={fullDetails.experienceVybe?.websiteUrl || "https://vybeplanner.framer.website/"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3.5 bg-[#CCFF00] hover:bg-[#b8e600] text-[#1C1B1F] font-bold text-sm sm:text-base rounded-full shadow-lg transition-all duration-300 inline-flex items-center gap-2 transform hover:-translate-y-0.5"
                >
                  <span>View Live Website</span>
                  <ExternalLink className="w-4 h-4 text-[#1C1B1F]" />
                </a>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer CTA */}
        <div className="px-6 py-4 bg-white border-t border-[#E4E2EB] flex items-center justify-between gap-4">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold text-[#5E5B68] hover:text-[#1C1B1F] bg-[#FAFAFA] hover:bg-[#F0EDF5] rounded-full border border-[#E4E2EB] transition-colors"
          >
            Close Spread
          </button>

          {project.projectUrl ? (
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-[#6C5CE7] hover:bg-[#5b4bc4] text-white text-xs font-bold rounded-full transition-all duration-300 shadow-md inline-flex items-center gap-2 transform hover:-translate-y-0.5"
            >
              <span>
                {project.title === 'NEAR'
                  ? 'Open Google Drive Folder'
                  : project.title === 'Lento Caffè'
                  ? 'View Live Prototype'
                  : project.title === 'VYBE'
                  ? 'View Live Website'
                  : 'Open Figma Design Spread'}
              </span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : (
            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-[#1C1B1F] text-white text-xs font-semibold rounded-full hover:bg-[#6C5CE7] transition-colors"
            >
              Close Spread
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
