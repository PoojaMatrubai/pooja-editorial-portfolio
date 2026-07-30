import React from 'react';
import { Quote, Heart, Sparkles } from 'lucide-react';
import { testimonials } from '../data/portfolioData';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-[#FAFAFA] relative overflow-hidden">
      {/* Dot Pattern Background */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      {/* Decorative Tapes */}
      <div className="washi-tape washi-tape-pink top-10 left-12 w-40 -rotate-3 hidden lg:block" />

      <div className="max-w-6xl mx-auto px-6 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FCE7F0] rounded-full border border-[#F2C9DC]">
            <span className="font-handwritten text-lg text-[#1C1B1F]">pinned notes ♡</span>
          </div>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl font-bold tracking-tight text-[#1C1B1F]">
            Kind Words & Collaborations
          </h2>
          <p className="text-sm text-[#5E5B68] max-w-md mx-auto font-normal">
            Sticky notes pinned by teammates, product leads, and design mentors.
          </p>
        </div>

        {/* Pinned Sticky Notes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {testimonials.map((item, index) => (
            <div 
              key={index}
              className="relative p-8 rounded-3xl border border-[#E4E2EB] shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between transform hover:scale-[1.02] cursor-pointer"
              style={{ 
                backgroundColor: item.accentBg,
                transform: `rotate(${item.rotation})`
              }}
            >
              {/* Tape Clip Top */}
              <div className={`washi-tape ${item.tapeColor} -top-3 left-1/2 -translate-x-1/2 w-32`} />

              <Quote className="w-8 h-8 text-[#1C1B1F]/30 mb-4" />

              <p className="font-handwritten text-2xl text-[#1C1B1F] leading-snug mb-6">
                "{item.quote}"
              </p>

              <div className="pt-4 border-t border-black/10 flex items-center justify-between">
                <div>
                  <h4 className="font-serif-editorial text-lg font-bold text-[#1C1B1F]">
                    {item.author}
                  </h4>
                  <p className="text-xs font-semibold text-[#5E5B68]">
                    {item.organization}
                  </p>
                </div>
                <Heart className="w-4 h-4 text-[#E84393] fill-[#E84393]" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
