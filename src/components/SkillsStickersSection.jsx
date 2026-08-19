import React, { useState } from 'react';
import { Sparkles, Code2, Layers, Cpu, Palette, Sliders, CheckCircle2, Bookmark, Star } from 'lucide-react';
import { skillsList } from '../data/portfolioData';

export default function SkillsStickersSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const skillCategories = [
    { id: 'All', label: 'All Capabilities' },
    { id: 'UI/UX', label: 'Product & UI/UX' },
    { id: 'Frontend', label: 'Frontend & Code' },
    { id: 'Tools', label: 'Design Tools & Media' },
  ];

  const enrichedSkills = [
    { name: "Figma", category: "UI/UX", level: "Expert", icon: "🎨", desc: "Design Systems & Interactive Prototypes", tagBg: "bg-[#F4D8E1]" },
    { name: "React", category: "Frontend", level: "Advanced", icon: "⚛️", desc: "Modern Web Apps & Dynamic UI Components", tagBg: "bg-[#D8E8F2]" },
    { name: "CSS3 / Styling", category: "Frontend", level: "Expert", icon: "💎", desc: "Tailwind, Tactile Layouts & Animations", tagBg: "bg-[#FEF7D8]" },
    { name: "HTML5", category: "Frontend", level: "Expert", icon: "📄", desc: "Semantic Web Structure & Accessibility", tagBg: "bg-[#EAE6F8]" },
    { name: "JavaScript", category: "Frontend", level: "Advanced", icon: "⚡", desc: "Interactive Micro-interactions & Logic", tagBg: "bg-[#FEF7D8]" },
    { name: "Photoshop", category: "Tools", level: "Advanced", icon: "✨", desc: "Graphic Assets & Image Editing", tagBg: "bg-[#D8E8F2]" },
    { name: "Affinity", category: "Tools", level: "Advanced", icon: "✒️", desc: "Vector Illustrations & Branding", tagBg: "bg-[#F4D8E1]" },
    { name: "Canva", category: "Tools", level: "Proficient", icon: "🌸", desc: "Marketing Collateral & Quick Assets", tagBg: "bg-[#FEF7D8]" },
    { name: "UX Research & Flows", category: "UI/UX", level: "Expert", icon: "🔍", desc: "User Journeys, Audits & Wireframing", tagBg: "bg-[#EAE6F8]" },
    { name: "Framer Prototyping", category: "UI/UX", level: "Advanced", icon: "🚀", desc: "High-Fidelity Interactive Web Experiences", tagBg: "bg-[#D8E8F2]" },
    { name: "AI Workflow Integration", category: "UI/UX", level: "Advanced", icon: "🤖", desc: "AI-Powered Color Analysis & Telemetry", tagBg: "bg-[#F4D8E1]" },
  ];

  const filteredSkills = enrichedSkills.filter(
    (skill) => selectedCategory === 'All' || skill.category === selectedCategory
  );

  return (
    <section id="skills" className="py-32 bg-[#FAF7F2] relative overflow-hidden bg-polka-dots-light border-t border-[#2D1E18]/10">
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b-2 border-dashed border-[#2D1E18]/20 pb-8">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FEF7D8] border border-[#2D1E18]/20 shadow-sm">
              <Star className="w-4 h-4 text-[#2D1E18]" />
              <span className="text-xs font-mono-tech text-[#2D1E18] uppercase tracking-widest font-bold">
                Design & Technical Capabilities
              </span>
            </div>
            <h2 className="font-serif-editorial text-4xl sm:text-6xl font-bold tracking-tight text-[#2D1E18]">
              Skills & Toolkit<span className="text-[#8C6E63]">.</span>
            </h2>
            <p className="text-[#6E5B54] text-base sm:text-lg">
              A curated sticker collection of product design methodologies, frontend tools, and creative software.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-mono-tech uppercase tracking-wider transition-all duration-300 ${
                  selectedCategory === cat.id
                    ? 'bg-[#2D1E18] text-[#FAF7F2] font-bold shadow-md -rotate-1'
                    : 'bg-[#F4EFE6] text-[#6E5B54] hover:text-[#2D1E18] border border-[#2D1E18]/15'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Paper Sticker Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white border-2 border-[#2D1E18] shadow-[4px_4px_0px_#2D1E18] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-200 space-y-4 group relative"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl transform group-hover:scale-125 transition-transform">{skill.icon}</span>
                <span className={`px-3 py-1 rounded-full border border-[#2D1E18]/20 text-[10px] font-mono-tech text-[#2D1E18] uppercase tracking-wider font-bold ${skill.tagBg}`}>
                  {skill.level}
                </span>
              </div>

              <div>
                <h3 className="font-serif-editorial text-2xl font-bold text-[#2D1E18]">
                  {skill.name}
                </h3>
                <p className="text-xs text-[#6E5B54] font-mono-tech mt-1">
                  {skill.desc}
                </p>
              </div>

              {/* Decorative Stitch Line */}
              <div className="pt-2 border-t border-dashed border-[#2D1E18]/20 flex items-center justify-between text-[10px] font-mono-tech text-[#8C6E63]">
                <span>CAPABILITY STICKER</span>
                <span className="font-bold">PA-2026</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
