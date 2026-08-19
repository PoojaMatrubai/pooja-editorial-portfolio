import React, { useState } from 'react';
import { ArrowUpRight, Sparkles, Folder, FolderOpen, ExternalLink, X, Eye, CheckCircle2, Bookmark } from 'lucide-react';
import { featuredProjects } from '../data/portfolioData';
import CaseStudyModal from './CaseStudyModal';

export default function FeaturedWorkSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [expandedFolderId, setExpandedFolderId] = useState('lento-caffe');

  // Custom tactile folder styles & colors for each project
  const folderThemes = {
    'lento-caffe': {
      tabBg: 'bg-[#F4D8E1]',
      tabText: 'text-[#2D1E18]',
      bodyBg: 'bg-[#FAF0F4]',
      accentColor: '#E84393',
      folderNo: 'FOLDER 01',
      label: 'MOBILE-FIRST UX & BRAND'
    },
    'vybe': {
      tabBg: 'bg-[#D8E8F2]',
      tabText: 'text-[#2D1E18]',
      bodyBg: 'bg-[#EBF3F8]',
      accentColor: '#0984E3',
      folderNo: 'FOLDER 02',
      label: 'AI TRAVEL PLATFORM'
    },
    'transorg-analytics': {
      tabBg: 'bg-[#FDE68A]',
      tabText: 'text-[#2D1E18]',
      bodyBg: 'bg-[#FEF7D8]',
      accentColor: '#D97706',
      folderNo: 'FOLDER 03',
      label: 'ENTERPRISE AI DASHBOARD'
    },
    'heui-color-analysis': {
      tabBg: 'bg-[#C7D2FE]',
      tabText: 'text-[#2D1E18]',
      bodyBg: 'bg-[#EEF2FF]',
      accentColor: '#4F46E5',
      folderNo: 'FOLDER 04',
      label: 'AI COLOR ANALYSIS'
    },
    'near-app': {
      tabBg: 'bg-[#EAE6F8]',
      tabText: 'text-[#2D1E18]',
      bodyBg: 'bg-[#F4F1FC]',
      accentColor: '#6C5CE7',
      folderNo: 'FOLDER 05',
      label: 'LOCATION & HACKATHON'
    }
  };

  const handleFolderClick = (project) => {
    if (expandedFolderId === project.id) {
      setSelectedProject(project);
    } else {
      setExpandedFolderId(project.id);
    }
  };

  return (
    <section id="work" className="py-32 bg-[#2D1E18] relative overflow-hidden bg-polka-dots-dark">
      
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#3D271D]/40 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-[#FAF7F2]/15 pb-8">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FAF7F2]/10 border border-[#FAF7F2]/20">
              <Folder className="w-4 h-4 text-[#D8E8F2]" />
              <span className="text-xs font-mono-tech text-[#FAF7F2] uppercase tracking-widest font-semibold">
                Signature Portfolio Archive
              </span>
            </div>
            <h2 className="font-serif-editorial text-4xl sm:text-6xl font-bold tracking-tight text-[#FAF7F2]">
              Design File Archive<span className="text-[#F4D8E1]">.</span>
            </h2>
            <p className="text-[#D2C4BC] text-base sm:text-lg">
              Click any physical file folder tab to open and inspect the design case study dossier.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono-tech text-[#D2C4BC] bg-[#FAF7F2]/10 px-4 py-2 rounded-xl border border-[#FAF7F2]/15">
            <Bookmark className="w-4 h-4 text-[#F4D8E1]" />
            <span>5 Curated Project Dossiers</span>
          </div>
        </div>

        {/* Physical Folder Stack Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start min-h-[600px]">
          
          {/* Left Column: Stacked Folder File Tabs Selector (Col 5) */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-mono-tech uppercase tracking-widest text-[#D2C4BC] mb-2 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#F4D8E1]" /> Select a Design File:
            </p>

            <div className="space-y-3">
              {featuredProjects.map((project, idx) => {
                const theme = folderThemes[project.id] || folderThemes['lento-caffe'];
                const isExpanded = expandedFolderId === project.id;

                return (
                  <div
                    key={project.id}
                    onClick={() => handleFolderClick(project)}
                    data-cursor="OPEN FILE ↗"
                    className={`folder-card-wrapper p-5 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                      isExpanded
                        ? `${theme.tabBg} border-[#2D1E18] shadow-xl translate-x-2`
                        : 'bg-[#3D271D] border-[#FAF7F2]/20 hover:border-[#FAF7F2]/60 text-[#FAF7F2]'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      {/* Folder Icon Badge */}
                      <div className={`p-2.5 rounded-xl border ${
                        isExpanded ? 'bg-[#2D1E18] text-[#FAF7F2]' : 'bg-[#2D1E18]/60 text-[#F4D8E1]'
                      }`}>
                        {isExpanded ? <FolderOpen className="w-5 h-5" /> : <Folder className="w-5 h-5" />}
                      </div>

                      <div>
                        <span className={`text-[10px] font-mono-tech font-bold tracking-widest uppercase block ${
                          isExpanded ? 'text-[#2D1E18]/70' : 'text-[#D2C4BC]'
                        }`}>
                          {theme.folderNo} • {theme.label}
                        </span>
                        <h3 className={`font-serif-editorial text-xl font-bold ${
                          isExpanded ? 'text-[#2D1E18]' : 'text-[#FAF7F2]'
                        }`}>
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-mono-tech font-semibold px-3 py-1 rounded-full border ${
                        isExpanded ? 'bg-[#2D1E18] text-[#FAF7F2] border-[#2D1E18]' : 'bg-[#FAF7F2]/10 text-[#D2C4BC] border-transparent'
                      }`}>
                        {isExpanded ? 'OPEN' : 'FILE'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Active Opened Folder Dossier View (Col 7) */}
          <div className="lg:col-span-7">
            {featuredProjects
              .filter((p) => p.id === expandedFolderId)
              .map((project) => {
                const theme = folderThemes[project.id] || folderThemes['lento-caffe'];

                return (
                  <div
                    key={project.id}
                    className={`rounded-3xl border-2 border-[#2D1E18] ${theme.bodyBg} shadow-2xl p-8 space-y-8 animate-fadeIn text-[#2D1E18] relative`}
                  >
                    {/* Top Folder Tab Header */}
                    <div className="flex items-center justify-between border-b-2 border-dashed border-[#2D1E18]/20 pb-6">
                      <div className="flex items-center gap-3">
                        <span className={`px-3 py-1 rounded-full ${theme.tabBg} border border-[#2D1E18]/20 text-xs font-mono-tech font-bold uppercase tracking-wider`}>
                          {theme.folderNo}
                        </span>
                        <span className="text-xs font-mono-tech text-[#6E5B54] uppercase tracking-widest font-bold">
                          {project.category}
                        </span>
                      </div>

                      <button
                        onClick={() => setSelectedProject(project)}
                        className="px-4 py-2 rounded-xl bg-[#2D1E18] text-[#FAF7F2] text-xs font-mono-tech uppercase font-bold flex items-center gap-2 hover:bg-[#3D271D] transition-colors shadow-sm"
                      >
                        <span>Full Dossier</span>
                        <ArrowUpRight className="w-4 h-4 text-[#F4D8E1]" />
                      </button>
                    </div>

                    {/* Main Featured Artwork Image Frame */}
                    <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border-2 border-[#2D1E18] shadow-md group bg-white">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                      />

                      {/* Click overlay trigger */}
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="absolute inset-0 bg-[#2D1E18]/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-mono-tech text-xs uppercase font-bold tracking-widest gap-2"
                      >
                        <Eye className="w-5 h-5 text-[#F4D8E1]" />
                        <span>Inspect Full Case Study</span>
                      </button>
                    </div>

                    {/* Folder Copy & Information */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-serif-editorial text-4xl font-bold text-[#2D1E18]">
                          {project.title}
                        </h3>
                        <span className="text-xs font-mono-tech text-[#6E5B54] font-bold">
                          {project.fullDetails?.timeline || "2026"}
                        </span>
                      </div>

                      <p className="text-base text-[#52372A] leading-relaxed font-normal">
                        {project.description}
                      </p>

                      {/* Tool Tags */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {project.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-3 py-1 rounded-lg bg-white/80 border border-[#2D1E18]/15 text-[11px] font-mono-tech text-[#2D1E18] font-semibold"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Action Footer */}
                    <div className="pt-6 border-t-2 border-dashed border-[#2D1E18]/20 flex items-center justify-between gap-4">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="py-3.5 px-6 rounded-xl bg-[#2D1E18] text-[#FAF7F2] font-mono-tech text-xs uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-[#3D271D] shadow-md transition-all"
                      >
                        <span>Open Case Study Dossier</span>
                        <ArrowUpRight className="w-4 h-4 text-[#F4D8E1]" />
                      </button>

                      {/* Live External Website Link */}
                      {project.projectUrl && (
                        <a
                          href={project.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-3.5 rounded-xl bg-white border-2 border-[#2D1E18] text-[#2D1E18] font-mono-tech text-xs uppercase font-bold flex items-center gap-2 hover:bg-[#FAF7F2] transition-colors"
                        >
                          <span>Launch Website</span>
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>

                  </div>
                );
              })}
          </div>

        </div>

      </div>

      {/* Case Study Full Modal */}
      {selectedProject && (
        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
