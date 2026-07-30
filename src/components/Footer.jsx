import React from 'react';
import { Heart, Sparkles, Star } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 bg-[#FAFAFA] border-t border-[#E4E2EB] relative overflow-hidden text-center">
      <div className="max-w-6xl mx-auto px-6 space-y-4">
        
        {/* Tiny Doodles */}
        <div className="flex items-center justify-center gap-3 text-lg opacity-80 select-none">
          <span>🌸</span>
          <Sparkles className="w-4 h-4 text-[#6C5CE7]" />
          <span>✨</span>
          <Star className="w-4 h-4 text-[#D97706] fill-[#FEF5D0]" />
          <span>🌸</span>
        </div>

        {/* Handwritten Footer Note */}
        <p className="font-handwritten text-2xl text-[#1C1B1F]">
          Made with lots of coffee & Figma ♡
        </p>

        {/* Copyright & Meta */}
        <div className="text-xs text-[#5E5B68] font-mono">
          © {new Date().getFullYear()} Pooja A. All Rights Reserved. • Designed with Editorial Scrapbook Aesthetics.
        </div>

      </div>
    </footer>
  );
}
