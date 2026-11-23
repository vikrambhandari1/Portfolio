import React from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  Edit3,
  Check,
} from 'lucide-react';
import { DESIGNER_INFO } from '../data/portfolioData.ts';
import { SubtleReveal } from './SubtleReveal.tsx';

interface HeroProps {
  designerInfo: typeof DESIGNER_INFO;
  isEditing: boolean;
  onToggleEdit: () => void;
  onUpdateDesignerInfo: (updated: Partial<typeof DESIGNER_INFO>) => void;
  onExploreWork: () => void;
  onOpenContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  designerInfo,
  isEditing,
  onToggleEdit,
  onUpdateDesignerInfo,
  onExploreWork,
}) => {
  const handleStatChange = (
    index: number,
    field: 'value' | 'label',
    val: string
  ) => {
    const nextStats = [...designerInfo.stats];
    nextStats[index] = { ...nextStats[index], [field]: val };
    onUpdateDesignerInfo({ stats: nextStats });
  };

  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] bg-transparent">
      {/* Sweeping Comet Horizon Arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[680px] overflow-hidden"
      >
        <div
          className="absolute left-1/2 top-[340px] -translate-x-1/2 w-[1600px] h-[900px] rounded-[100%] border-t border-[#E2D5BE]/20 bg-gradient-to-b from-[#10172A]/45 via-[#07090E]/80 to-transparent"
          style={{
            boxShadow:
              '0 -30px 120px -10px rgba(226, 213, 190, 0.09), inset 0 20px 80px rgba(142, 168, 216, 0.07)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 pt-16 pb-24 lg:pt-24 lg:pb-32">
        {/* Centered Comet-Style Hero Stage */}
        <SubtleReveal className="text-center max-w-3xl mx-auto">
          {/* Minimal Eyebrow */}
          <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.22em] text-[#E2D5BE] mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E2D5BE] shadow-[0_0_10px_#E2D5BE]" />
            <span>
              {designerInfo.name} · {designerInfo.title}
            </span>
          </div>

          {/* Editorial Headline */}
          {isEditing ? (
            <input
              type="text"
              value={designerInfo.tagline}
              onChange={(e) => onUpdateDesignerInfo({ tagline: e.target.value })}
              aria-label="Hero headline"
              className="w-full text-center text-4xl sm:text-5xl lg:text-[64px] font-normal tracking-[-0.025em] text-[#F3EFE6] leading-[1.08] mb-6 bg-[#0E131F]/90 border border-[#D4C5A9]/50 rounded-xl px-4 py-2 focus:outline-none"
            />
          ) : (
            <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-normal tracking-[-0.03em] text-[#F3EFE6] leading-[1.06] mb-7">
              Designing calm, scalable{' '}
              <span className="font-serif-editorial italic font-normal text-[#E2D5BE]">
                digital products.
              </span>
            </h1>
          )}

          {/* Clean, Concise Summary */}
          {isEditing ? (
            <textarea
              rows={3}
              value={designerInfo.bio}
              onChange={(e) => onUpdateDesignerInfo({ bio: e.target.value })}
              aria-label="Designer biography"
              className="w-full text-center text-base sm:text-lg text-[#C8C2B8] leading-[1.7] bg-[#0E131F]/90 border border-[#D4C5A9]/50 rounded-xl p-3 mb-10 focus:outline-none"
            />
          ) : (
            <p className="text-base sm:text-[18px] text-[#B8B2A6] leading-[1.75] font-normal max-w-2xl mx-auto mb-10">
              Product Designer with {designerInfo.experienceYears} years of experience crafting web, mobile, and enterprise SaaS products for clients like AT&amp;T, Salesforce, and Charter—powered by scalable design systems and AI workflows.
            </p>
          )}

          {/* Clean Action Row */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onExploreWork}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#E2D5BE] hover:bg-[#F3EFE6] text-[#07090E] text-sm font-semibold tracking-[0.01em] transition-all shadow-[0_0_35px_rgba(226,213,190,0.22)] cursor-pointer"
            >
              <span>Explore Selected Works</span>
              <ArrowDown className="w-4 h-4" />
            </button>

            <a
              href={designerInfo.social.behance}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0E1320]/80 hover:bg-[#161E31] text-[#F3EFE6] border border-white/[0.12] hover:border-[#E2D5BE]/40 text-sm font-medium transition-all"
            >
              <span>Behance Portfolio</span>
              <ArrowUpRight className="w-4 h-4 text-[#E2D5BE]" />
            </a>

            <a
              href={designerInfo.resumePdfUrl}
              target="_blank"
              rel="noreferrer"
              download="Vikram_Bhandari_2026.pdf"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-transparent hover:bg-white/[0.05] text-[#C8C2B8] hover:text-[#F3EFE6] border border-white/[0.08] text-sm font-medium transition-colors"
            >
              <FileText className="w-4 h-4 text-[#E2D5BE]" />
              <span>Resume PDF</span>
            </a>
          </div>
        </SubtleReveal>

        {/* Comet Browser-Style Floating Glass Frame (Minimalist, High Clarity) */}
        <SubtleReveal delay={0.08} className="mt-16 lg:mt-20">
          <div className="rounded-3xl border border-white/[0.1] bg-[#0B0F1A]/70 backdrop-blur-2xl shadow-[0_30px_100px_rgba(0,0,0,0.65)] overflow-hidden">
            {/* Minimal Window Bar */}
            <div className="px-6 py-4 border-b border-white/[0.06] flex items-center justify-between text-xs font-mono text-[#A39E93]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#E2D5BE]/60" />
                <span className="ml-2 text-[#C8C2B8]">
                  vikrambhandari.design
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="hidden sm:inline text-[#A39E93]">
                  New Delhi, India · {designerInfo.phone}
                </span>
                <button
                  type="button"
                  onClick={onToggleEdit}
                  className="inline-flex items-center gap-1.5 text-[11px] text-[#E2D5BE] hover:text-[#F3EFE6] transition-colors cursor-pointer"
                >
                  {isEditing ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Done</span>
                    </>
                  ) : (
                    <>
                      <Edit3 className="w-3 h-3" />
                      <span>Edit</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Clean 4-Metric Strip (Max 2 Data Points Per Cell for Instant Clarity) */}
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.06]">
              {designerInfo.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="p-8 sm:p-10 text-center flex flex-col items-center justify-center"
                >
                  {isEditing ? (
                    <div className="space-y-2 w-full">
                      <input
                        type="text"
                        value={stat.value}
                        onChange={(e) =>
                          handleStatChange(idx, 'value', e.target.value)
                        }
                        aria-label={`Metric ${idx + 1} value`}
                        className="w-full text-center text-2xl font-serif-editorial italic text-[#E2D5BE] bg-[#07090E] border border-[#D4C5A9]/50 rounded px-2 py-1"
                      />
                      <input
                        type="text"
                        value={stat.label}
                        onChange={(e) =>
                          handleStatChange(idx, 'label', e.target.value)
                        }
                        aria-label={`Metric ${idx + 1} label`}
                        className="w-full text-center text-xs text-[#F3EFE6] bg-[#07090E] border border-[#D4C5A9]/50 rounded px-2 py-1"
                      />
                    </div>
                  ) : (
                    <>
                      <div className="text-4xl sm:text-5xl font-serif-editorial italic text-[#E2D5BE] tracking-tight mb-2">
                        {stat.value}
                      </div>
                      <div className="text-xs font-mono uppercase tracking-[0.14em] text-[#A39E93]">
                        {stat.label}
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </SubtleReveal>
      </div>
    </section>
  );
};
