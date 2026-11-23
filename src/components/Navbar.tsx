import React, { useState } from 'react';
import { Copy, Check, ArrowUpRight } from 'lucide-react';
import { DESIGNER_INFO } from '../data/portfolioData.ts';

interface NavbarProps {
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    try {
      navigator.clipboard.writeText(DESIGNER_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#07090E]/80 backdrop-blur-xl border-b border-white/[0.06]">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 h-16 flex items-center justify-between gap-8 text-[13px]">
        {/* Zone 1: Minimal Identity (Studio DMCG style) */}
        <a
          href="#"
          className="flex items-center gap-2.5 text-[#F3EFE6] hover:opacity-80 transition-opacity whitespace-nowrap"
        >
          <span className="w-2 h-2 rounded-full bg-[#E2D5BE]" />
          <span className="font-medium tracking-[-0.01em]">
            {DESIGNER_INFO.name}
          </span>
          <span className="hidden sm:inline text-[#A39E93] font-normal">
            — {DESIGNER_INFO.title}
          </span>
        </a>

        {/* Zone 2: DMCG Signature One-Click Email Copy Utility */}
        <button
          type="button"
          onClick={handleCopyEmail}
          className="hidden md:inline-flex items-center gap-2 text-[#A39E93] hover:text-[#E2D5BE] transition-colors cursor-pointer"
          title="Click to copy email"
        >
          <span>{DESIGNER_INFO.email}</span>
          {copied ? (
            <span className="inline-flex items-center gap-1 text-xs text-[#E2D5BE]">
              <Check className="w-3 h-3" />
              Copied
            </span>
          ) : (
            <Copy className="w-3 h-3 opacity-60" />
          )}
        </button>

        {/* Zone 3: Minimal External Links */}
        <div className="flex items-center gap-6 whitespace-nowrap">
          <a
            href={DESIGNER_INFO.social.behance}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[#F3EFE6] hover:text-[#E2D5BE] transition-colors"
          >
            <span>Behance</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#E2D5BE]" />
          </a>

          <a
            href={DESIGNER_INFO.social.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1 text-[#A39E93] hover:text-[#F3EFE6] transition-colors"
          >
            <span>LinkedIn</span>
          </a>

          <a
            href={DESIGNER_INFO.resumePdfUrl}
            target="_blank"
            rel="noreferrer"
            download="Vikram_Bhandari_2026.pdf"
            className="text-[#E2D5BE] hover:text-[#F3EFE6] transition-colors font-medium"
          >
            Resume PDF
          </a>
        </div>
      </div>
    </header>
  );
};
