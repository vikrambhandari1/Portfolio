import React from 'react';

interface ProjectMockupProps {
  projectId: string;
  className?: string;
}

export const ProjectMockup: React.FC<ProjectMockupProps> = ({
  projectId,
  className = '',
}) => {
  switch (projectId) {
    case 'strata-cloud':
      return (
        <div
          className={`relative w-full h-full bg-gradient-to-b from-[#0E1526] to-[#080B12] p-8 flex flex-col items-center justify-center overflow-hidden select-none border-b border-white/[0.06] ${className}`}
        >
          {/* Soft Golden & Navy Glow */}
          <div
            className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-56 rounded-full opacity-35"
            style={{
              background:
                'radial-gradient(circle, rgba(226,213,190,0.28) 0%, rgba(14,21,38,0) 70%)',
            }}
          />

          {/* Minimal Floating Comet-Style Glass Window */}
          <div className="relative z-10 w-full max-w-md rounded-2xl bg-[#0B0F1A]/90 border border-white/[0.1] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#A39E93]">
                AT&amp;T · Salesforce · Charter
              </span>
              <span className="w-2 h-2 rounded-full bg-[#E2D5BE]" />
            </div>

            {/* Clean Sparkline Curve */}
            <svg className="w-full h-16 overflow-visible mb-4" viewBox="0 0 300 60">
              <defs>
                <linearGradient id="cometGoldFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E2D5BE" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#E2D5BE" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <path
                d="M0,50 Q60,44 110,32 T210,16 T300,6 L300,60 L0,60 Z"
                fill="url(#cometGoldFill)"
              />
              <path
                d="M0,50 Q60,44 110,32 T210,16 T300,6"
                fill="none"
                stroke="#E2D5BE"
                strokeWidth="2"
              />
              <circle cx="300" cy="6" r="4" fill="#E2D5BE" />
            </svg>

            <div className="flex items-baseline justify-between pt-3 border-t border-white/[0.06]">
              <span className="text-xs text-[#A39E93]">User Retention Lift</span>
              <span className="text-2xl font-serif-editorial italic text-[#E2D5BE]">
                +40%
              </span>
            </div>
          </div>
        </div>
      );

    case 'kinetic-ds':
      return (
        <div
          className={`relative w-full h-full bg-gradient-to-b from-[#101624] to-[#080B12] p-8 flex flex-col items-center justify-center overflow-hidden select-none border-b border-white/[0.06] ${className}`}
        >
          <div
            className="pointer-events-none absolute -bottom-16 right-10 w-80 h-52 rounded-full opacity-30"
            style={{
              background:
                'radial-gradient(circle, rgba(142,168,216,0.28) 0%, rgba(14,21,38,0) 70%)',
            }}
          />

          <div className="relative z-10 w-full max-w-md rounded-2xl bg-[#0B0F1A]/90 border border-white/[0.1] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#A39E93]">
                Design Systems &amp; AI
              </span>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#07090E] border border-white/25" />
                <span className="w-3 h-3 rounded-full bg-[#8EA8D8]" />
                <span className="w-3 h-3 rounded-full bg-[#E2D5BE]" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="text-2xl font-serif-editorial italic text-[#E2D5BE]">
                  30%
                </div>
                <div className="text-[11px] text-[#A39E93] mt-0.5">
                  Faster Dev Handoff
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="text-2xl font-serif-editorial italic text-[#F3EFE6]">
                  9 hrs/wk
                </div>
                <div className="text-[11px] text-[#A39E93] mt-0.5">
                  Saved via AI Flows
                </div>
              </div>
            </div>

            <div className="text-[11px] font-mono text-[#A39E93] pt-2 border-t border-white/[0.06]">
              Figma · Claude Code · Antigravity · Lovable
            </div>
          </div>
        </div>
      );

    case 'meridian-pay':
      return (
        <div
          className={`relative w-full h-full bg-gradient-to-b from-[#111526] to-[#080B12] p-8 flex flex-col items-center justify-center overflow-hidden select-none border-b border-white/[0.06] ${className}`}
        >
          <div className="relative z-10 w-full max-w-md rounded-2xl bg-[#0B0F1A]/90 border border-white/[0.1] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#A39E93]">
                Grezpay Fintech Platform
              </span>
              <span className="text-[11px] font-mono text-[#E2D5BE]">
                A/B Validated
              </span>
            </div>

            <div className="space-y-2.5 mb-5">
              <div className="flex justify-between text-xs text-[#C8C2B8]">
                <span>User Adoption &amp; Engagement</span>
                <span className="font-mono text-[#E2D5BE]">+25%</span>
              </div>
              <div className="w-full h-2 bg-white/[0.06] rounded-full overflow-hidden">
                <div className="w-4/5 h-full bg-gradient-to-r from-[#8EA8D8] to-[#E2D5BE] rounded-full" />
              </div>
            </div>

            <div className="flex items-baseline justify-between pt-3 border-t border-white/[0.06]">
              <span className="text-xs text-[#A39E93]">Checkout &amp; Onboarding</span>
              <span className="text-xl font-serif-editorial italic text-[#E2D5BE]">
                Frictionless UX
              </span>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div
          className={`relative w-full h-full bg-gradient-to-b from-[#0E1624] to-[#080B12] p-8 flex flex-col items-center justify-center overflow-hidden select-none border-b border-white/[0.06] ${className}`}
        >
          <div className="relative z-10 w-full max-w-md rounded-2xl bg-[#0B0F1A]/90 border border-white/[0.1] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#A39E93]">
                Ahex Technologies
              </span>
              <span className="text-[11px] font-mono text-[#E2D5BE]">
                Multi-Platform
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 mb-4 text-center">
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="text-sm font-medium text-[#F3EFE6]">iOS</div>
                <div className="text-[10px] text-[#A39E93] mt-0.5">Native</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="text-sm font-medium text-[#F3EFE6]">Android</div>
                <div className="text-[10px] text-[#A39E93] mt-0.5">Native</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="text-sm font-medium text-[#E2D5BE]">Web</div>
                <div className="text-[10px] text-[#A39E93] mt-0.5">Responsive</div>
              </div>
            </div>

            <div className="flex items-baseline justify-between pt-3 border-t border-white/[0.06]">
              <span className="text-xs text-[#A39E93]">PM Partnership</span>
              <span className="text-sm font-serif-editorial italic text-[#E2D5BE]">
                KPI-Aligned Delivery
              </span>
            </div>
          </div>
        </div>
      );
  }
};
