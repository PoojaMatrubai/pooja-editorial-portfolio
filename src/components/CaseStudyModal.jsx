import React from 'react';
import { X, ExternalLink, CheckCircle, Layers, Users, Zap, Award } from 'lucide-react';

export default function CaseStudyModal({ project, onClose }) {
  if (!project) return null;

  const { fullDetails } = project;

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

          {/* Header & Mockup Hero */}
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

          {/* Large Project Image Banner */}
          <div className="relative rounded-2xl overflow-hidden border border-[#E4E2EB] shadow-md bg-white">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-auto object-cover max-h-[480px]"
            />
          </div>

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
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#5E5B68]">Impact</span>
              <p className="text-sm font-bold text-[#6C5CE7] mt-0.5">{project.category}</p>
            </div>
          </div>

          {/* Project Breakdown: Overview, Challenge, Solution, Impact */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Overview */}
            <div className="bg-white p-6 rounded-2xl border border-[#E4E2EB] space-y-3">
              <h3 className="font-serif-editorial text-xl font-bold text-[#1C1B1F] flex items-center gap-2">
                <Users className="w-5 h-5 text-[#6C5CE7]" /> Background & Context
              </h3>
              <p className="text-sm text-[#5E5B68] leading-relaxed">
                {fullDetails.overview}
              </p>
            </div>

            {/* The Challenge */}
            <div className="bg-white p-6 rounded-2xl border border-[#E4E2EB] space-y-3">
              <h3 className="font-serif-editorial text-xl font-bold text-[#1C1B1F] flex items-center gap-2">
                <Zap className="w-5 h-5 text-[#E84393]" /> The Design Challenge
              </h3>
              <p className="text-sm text-[#5E5B68] leading-relaxed">
                {fullDetails.challenge}
              </p>
            </div>
          </div>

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

          {/* Impact Banner */}
          <div className="p-6 bg-gradient-to-r from-[#EAE6F8] to-[#FCE7F0] rounded-2xl border border-[#E4E2EB] flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-widest text-[#6C5CE7]">Key Results & Validation</span>
              <p className="font-serif-editorial text-lg font-bold text-[#1C1B1F]">
                {fullDetails.impact}
              </p>
            </div>
            <Award className="w-8 h-8 text-[#6C5CE7] hidden sm:block" />
          </div>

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
              <span>{project.title === 'NEAR' ? 'Open Google Drive Folder' : 'Open Figma Design Spread'}</span>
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
