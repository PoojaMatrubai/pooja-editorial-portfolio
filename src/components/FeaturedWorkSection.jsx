import React, { useState } from 'react';
import { ArrowUpRight, Sparkles, Eye, Layers } from 'lucide-react';
import { featuredProjects } from '../data/portfolioData';
import CaseStudyModal from './CaseStudyModal';

function ProjectCardImage({ project, onOpenModal }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const hasGallery = project.gallery && project.gallery.length > 0;
  const currentImg = hasGallery ? project.gallery[activeIdx].url : project.image;
  const currentCaption = hasGallery ? project.gallery[activeIdx].caption : project.title;
  const currentTitle = hasGallery ? project.gallery[activeIdx].title : null;

  return (
    <div className="space-y-3">
      <div
        onClick={onOpenModal}
        className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#E4E2EB] bg-[#0F0F12] group-hover:scale-[1.01] transition-transform duration-500 cursor-pointer shadow-md"
      >
        <img
          key={currentImg}
          src={currentImg}
          alt={currentCaption}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 animate-fadeIn"
        />

        {/* Gallery Badge Indicator */}
        {hasGallery && (
          <div className="absolute top-3 left-3 z-10">
            <span className="px-3 py-1 bg-[#1C1B1F]/85 backdrop-blur-md border border-white/20 text-white text-[11px] font-bold rounded-full shadow-lg inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#CCFF00]" />
              {currentTitle}
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-[#1C1B1F]/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="px-5 py-2.5 bg-white/95 backdrop-blur-md text-[#1C1B1F] text-xs font-bold rounded-full shadow-lg flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <Eye className="w-4 h-4 text-[#6C5CE7]" /> Quick View Spread
          </span>
        </div>
      </div>

      {/* Gallery Selector Pills */}
      {hasGallery && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {project.gallery.map((item, gIdx) => (
            <button
              key={gIdx}
              onClick={(e) => {
                e.stopPropagation();
                setActiveIdx(gIdx);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-300 flex items-center gap-2 border ${
                activeIdx === gIdx
                  ? 'bg-[#1C1B1F] text-white border-[#1C1B1F] shadow-sm scale-[1.02]'
                  : 'bg-white text-[#5E5B68] border-[#E4E2EB] hover:border-[#1C1B1F] hover:text-[#1C1B1F]'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${activeIdx === gIdx ? 'bg-[#CCFF00]' : 'bg-[#D1D0D6]'}`} />
              <span>{item.title}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function FeaturedWorkSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="work" className="py-24 bg-white relative overflow-hidden">
      {/* Editorial Grid Background */}
      <div className="absolute inset-0 bg-grid-paper opacity-50 pointer-events-none" />

      {/* Decorative Washi Tapes */}
      <div className="washi-tape washi-tape-lavender top-16 right-10 w-44 rotate-6 hidden lg:block" />
      <div className="washi-tape washi-tape-pink bottom-20 left-12 w-40 -rotate-3 hidden lg:block" />

      <div className="max-w-6xl mx-auto px-6 relative z-10 space-y-16">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E4E2EB] pb-8">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FCE7F0] rounded-full border border-[#F2C9DC]">
              <span className="font-handwritten text-lg text-[#1C1B1F]">magazine spreads ♡</span>
            </div>
            <h2 className="font-serif-editorial text-4xl sm:text-6xl font-bold tracking-tight text-[#1C1B1F]">
              Featured Work & Case Studies
            </h2>
          </div>

          <p className="text-sm text-[#5E5B68] max-w-xs font-normal">
            Each project is presented like an editorial feature spread, detailing problem statements, design systems, and real impact.
          </p>
        </div>

        {/* Editorial Project Cards Stack */}
        <div className="space-y-16">
          {featuredProjects.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={project.id}
                className="group relative bg-[#FAFAFA] rounded-3xl border border-[#E4E2EB] p-6 sm:p-10 shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden"
              >
                {/* Washi Tape Accent on Card */}
                <div className={`washi-tape ${index === 0 ? 'washi-tape-pink' : index === 1 ? 'washi-tape-lavender' : 'washi-tape-green'} -top-3 ${isEven ? 'left-10' : 'right-10'} w-36 ${isEven ? '-rotate-2' : 'rotate-3'}`} />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

                  {/* Image Column */}
                  <div className={`lg:col-span-7 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <ProjectCardImage project={project} onOpenModal={() => setSelectedProject(project)} />
                  </div>

                  {/* Content Column */}
                  <div className={`lg:col-span-5 ${isEven ? 'lg:order-2' : 'lg:order-1'} space-y-6`}>
                    <div className="space-y-2">
                      <span className="text-xs font-mono uppercase tracking-widest text-[#6C5CE7] font-semibold">
                        Issue 0{index + 1} • {project.category}
                      </span>
                      <h3 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-[#1C1B1F] group-hover:text-[#6C5CE7] transition-colors leading-tight">
                        {project.title}
                      </h3>
                      <p className="font-serif-editorial text-lg italic text-[#5E5B68]">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm text-[#5E5B68] leading-relaxed font-normal">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-3 py-1 bg-white border border-[#E4E2EB] text-xs text-[#5E5B68] rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="pt-2 flex items-center gap-4 flex-wrap">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#1C1B1F] group-hover:text-[#6C5CE7] border-b-2 border-[#1C1B1F] group-hover:border-[#6C5CE7] pb-1 transition-all"
                      >
                        <span>Read Case Study</span>
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </button>

                      {project.projectUrl && (
                        <a
                          href={project.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-white border border-[#E4E2EB] text-xs font-semibold text-[#5E5B68] hover:text-[#6C5CE7] hover:border-[#6C5CE7] rounded-full transition-all shadow-sm hover:scale-105"
                        >
                          <span>
                            {project.title === 'NEAR'
                              ? 'Google Drive ↗'
                              : project.title === 'Lento Caffè'
                              ? 'Live Prototype ↗'
                              : project.title === 'VYBE'
                              ? 'Design Prototype ↗'
                              : 'Figma Design ↗'}
                          </span>
                        </a>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Case Study Modal Popup */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
