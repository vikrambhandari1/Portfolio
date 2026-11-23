import React from 'react';
import { ArrowUp } from 'lucide-react';
import { DESIGNER_INFO, ExperienceItem } from '../data/portfolioData.ts';

interface FooterProps {
  designerInfo: typeof DESIGNER_INFO;
  experiences: ExperienceItem[];
  onResetPlaceholders: () => void;
}

export const Footer: React.FC<FooterProps> = ({ designerInfo }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.06] bg-transparent relative z-10 pb-24 sm:pb-12">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 py-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#A39E93]">
        <div>
          © {new Date().getFullYear()} {designerInfo.name} — {designerInfo.title}
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 text-[#E2D5BE] hover:text-[#F3EFE6] transition-colors cursor-pointer"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
};
