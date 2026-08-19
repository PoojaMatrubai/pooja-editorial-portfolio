import React from 'react';
import { ArrowUp, Sparkles, Heart } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#2D1E18] text-[#FAF7F2] border-t-2 border-dashed border-[#FAF7F2]/20 py-12 px-6 relative z-10 text-xs font-mono-tech">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Brand & Copyright */}
        <div className="flex items-center gap-3">
          <span className="font-serif-editorial font-bold text-xl text-[#FAF7F2]">
            Pooja Matrubai
          </span>
          <span className="text-[#8C6E63]">|</span>
          <span className="text-[#D2C4BC]">
            © {new Date().getFullYear()} Pooja Matrubai. All rights reserved.
          </span>
        </div>

        {/* Philosophy & Back to Top */}
        <div className="flex items-center gap-6">
          <span className="text-[#D2C4BC] hidden md:inline flex items-center gap-1">
            Form follows feeling & function <Heart className="w-3 h-3 text-[#F4D8E1] fill-[#F4D8E1]" />
          </span>

          <button
            onClick={scrollToTop}
            data-cursor="LINK"
            className="px-4 py-2.5 rounded-xl bg-[#FAF7F2] hover:bg-[#D8E8F2] text-[#2D1E18] font-bold flex items-center gap-2 transition-all active:scale-95 shadow-sm"
            aria-label="Back to top"
          >
            <span className="uppercase tracking-wider">Back to Top</span>
            <ArrowUp className="w-4 h-4 text-[#2D1E18]" />
          </button>
        </div>

      </div>
    </footer>
  );
}
