import React, { useEffect, useState } from 'react';
import { X, ExternalLink, ArrowUpRight, CheckCircle2, Layers, Calendar, User, Target, Sparkles, Smartphone, Globe, Bookmark } from 'lucide-react';

export default function CaseStudyModal({ project, onClose }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  const details = project.fullDetails || {};
  const gallery = project.gallery || [{ url: project.image, title: project.title, caption: project.description }];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#2D1E18]/85 backdrop-blur-md animate-fadeIn">
      {/* Modal Dossier Paper Folder Container */}
      <div className="relative w-full max-w-5xl my-auto rounded-3xl bg-[#FAF7F2] border-2 border-[#2D1E18] shadow-[0_30px_90px_rgba(45,30,24,0.4)] overflow-hidden text-[#2D1E18] flex flex-col max-h-[90vh]">
        
        {/* Sticky Top Header */}
        <div className="sticky top-0 z-30 px-6 py-4 bg-[#F4EFE6] border-b-2 border-dashed border-[#2D1E18]/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-[#D8E8F2] border border-[#2D1E18]/20 text-xs font-mono-tech font-bold uppercase text-[#2D1E18]">
              {project.category.split('•')[0]}
            </span>
            <h3 className="font-serif-editorial text-xl font-bold truncate max-w-md hidden sm:block">
              {project.title}
            </h3>
          </div>

          <div className="flex items-center gap-3">
            {project.projectUrl && (
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2D1E18] text-[#FAF7F2] text-xs font-mono-tech uppercase font-bold hover:bg-[#3D271D] transition-colors"
              >
                <span>Live Website</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white border border-[#2D1E18]/20 text-[#2D1E18] hover:bg-[#FEF7D8] transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-12 bg-polka-dots-light">
          
          {/* Main Visual Gallery & Hero Banner */}
          <div className="space-y-4">
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border-2 border-[#2D1E18] bg-white shadow-md">
              <img
                src={gallery[activeImageIndex]?.url || project.image}
                alt={gallery[activeImageIndex]?.title || project.title}
                className="w-full h-full object-cover object-top transition-all duration-500"
              />
              
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#2D1E18]/90 backdrop-blur-md text-white z-10">
                <h4 className="font-serif-editorial text-xl font-bold">
                  {gallery[activeImageIndex]?.title || project.title}
                </h4>
                <p className="text-xs font-mono-tech text-[#D2C4BC] mt-1">
                  {gallery[activeImageIndex]?.caption || project.subtitle}
                </p>
              </div>
            </div>

            {/* Gallery Thumbnail Selector */}
            {gallery.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {gallery.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-24 aspect-[16/9] rounded-lg overflow-hidden border-2 transition-all ${
                      activeImageIndex === idx ? 'border-[#2D1E18] ring-2 ring-[#2D1E18]/40 scale-105' : 'border-[#2D1E18]/20 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={item.url} alt={item.title} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick Details Dossier Sidebar Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 rounded-2xl bg-[#F4EFE6] border border-[#2D1E18]/15 text-xs font-mono-tech">
            <div className="space-y-1">
              <span className="text-[#6E5B54] uppercase tracking-widest flex items-center gap-1.5 font-bold">
                <User className="w-3.5 h-3.5 text-[#2D1E18]" /> Role
              </span>
              <p className="font-bold text-[#2D1E18] text-sm">{details.role || "Lead UI/UX Designer"}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[#6E5B54] uppercase tracking-widest flex items-center gap-1.5 font-bold">
                <Calendar className="w-3.5 h-3.5 text-[#2D1E18]" /> Timeline
              </span>
              <p className="font-bold text-[#2D1E18] text-sm">{details.timeline || "2026"}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[#6E5B54] uppercase tracking-widest flex items-center gap-1.5 font-bold">
                <Globe className="w-3.5 h-3.5 text-[#2D1E18]" /> Client / Scope
              </span>
              <p className="font-bold text-[#2D1E18] text-sm">{details.client || "Concept & Product Strategy"}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[#6E5B54] uppercase tracking-widest flex items-center gap-1.5 font-bold">
                <Target className="w-3.5 h-3.5 text-[#2D1E18]" /> Category
              </span>
              <p className="font-bold text-[#2D1E18] text-sm truncate">{project.category.split('•')[0]}</p>
            </div>
          </div>

          {/* Storytelling Sections */}
          <div className="space-y-8 text-[#52372A]">
            {/* Overview */}
            <div className="space-y-3">
              <h4 className="font-serif-editorial text-2xl font-bold text-[#2D1E18] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#8C6E63]" /> Project Overview
              </h4>
              <p className="text-base leading-relaxed text-[#2D1E18]">
                {details.overview || project.description}
              </p>
            </div>

            {/* Lento Caffe Special Live Links */}
            {details.experienceLento && (
              <div className="p-6 rounded-2xl bg-[#F4D8E1] border-2 border-[#2D1E18] space-y-4 shadow-sm">
                <h5 className="font-serif-editorial text-xl font-bold text-[#2D1E18] flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-[#2D1E18]" /> Experience Lento Caffè Live
                </h5>
                <div className="flex flex-wrap gap-4">
                  <a
                    href={details.experienceLento.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-[#2D1E18] text-[#FAF7F2] text-xs font-mono-tech uppercase font-bold flex items-center gap-2"
                  >
                    <span>Full Desktop Experience</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href={details.experienceLento.mobileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-[#D8E8F2] text-[#2D1E18] text-xs font-mono-tech uppercase font-bold border border-[#2D1E18] flex items-center gap-2"
                  >
                    <span>Mobile Phone View</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            )}

            {/* Challenge */}
            {details.challenge && (
              <div className="space-y-3 p-6 rounded-2xl bg-white border border-[#2D1E18]/15">
                <h4 className="font-serif-editorial text-2xl font-bold text-[#2D1E18]">
                  The Design Challenge
                </h4>
                <p className="text-base leading-relaxed text-[#52372A]">
                  {details.challenge}
                </p>
              </div>
            )}

            {/* Research & Decisions */}
            {(details.research || details.keyDecisions || details.solution) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Research Points */}
                {details.research && (
                  <div className="space-y-4 p-6 rounded-2xl bg-white border border-[#2D1E18]/15">
                    <h5 className="font-serif-editorial text-xl font-bold text-[#2D1E18]">
                      User Research & Insights
                    </h5>
                    <ul className="space-y-2.5 text-sm text-[#52372A]">
                      {details.research.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#8C6E63] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Key Decisions / Solution */}
                {(details.keyDecisions || details.solution) && (
                  <div className="space-y-4 p-6 rounded-2xl bg-white border border-[#2D1E18]/15">
                    <h5 className="font-serif-editorial text-xl font-bold text-[#2D1E18]">
                      Key Design Decisions
                    </h5>
                    <ul className="space-y-2.5 text-sm text-[#52372A]">
                      {(details.keyDecisions || details.solution).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#2D1E18] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Impact / Outcome */}
            {details.impact && (
              <div className="p-6 rounded-2xl bg-[#FEF7D8] border-2 border-[#2D1E18] space-y-2">
                <h5 className="font-serif-editorial text-xl font-bold text-[#2D1E18]">
                  Project Impact & Outcomes
                </h5>
                <p className="text-base text-[#2D1E18] font-semibold">{details.impact}</p>
              </div>
            )}
          </div>

          {/* Bottom Action Footer */}
          <div className="pt-6 border-t-2 border-dashed border-[#2D1E18]/20 flex items-center justify-between">
            <span className="text-xs font-mono-tech text-[#6E5B54]">
              Pooja Matrubai • Digital Design Archive Dossier
            </span>
            {project.projectUrl && (
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-[#2D1E18] text-[#FAF7F2] text-xs font-mono-tech uppercase font-bold flex items-center gap-2 shadow-md hover:scale-105 transition-transform"
              >
                <span>Launch Live Website</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
