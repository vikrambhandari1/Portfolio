import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { SubtleReveal } from './SubtleReveal.tsx';

type RadiusScale = 'sharp' | 'architectural' | 'pill';
type AccentTheme = 'champagne' | 'celestial' | 'emerald';

export const DesignSystemPlayground: React.FC = () => {
  const [radius, setRadius] = useState<RadiusScale>('architectural');
  const [accent, setAccent] = useState<AccentTheme>('champagne');
  const [aiWorkflowEnabled, setAiWorkflowEnabled] = useState(true);

  const radiusConfig: Record<
    RadiusScale,
    { card: string; button: string; label: string }
  > = {
    sharp: {
      card: 'rounded-none',
      button: 'rounded-none',
      label: '0px Sharp',
    },
    architectural: {
      card: 'rounded-2xl',
      button: 'rounded-xl',
      label: '16px Glass',
    },
    pill: {
      card: 'rounded-3xl',
      button: 'rounded-full',
      label: '24px Comet',
    },
  };

  const accentConfig: Record<
    AccentTheme,
    {
      name: string;
      hex: string;
      bg: string;
      text: string;
    }
  > = {
    champagne: {
      name: 'Comet Gold',
      hex: '#E2D5BE',
      bg: 'bg-[#E2D5BE]',
      text: 'text-[#E2D5BE]',
    },
    celestial: {
      name: 'Celestial Blue',
      hex: '#8EA8D8',
      bg: 'bg-[#8EA8D8]',
      text: 'text-[#8EA8D8]',
    },
    emerald: {
      name: 'Aurora Mint',
      hex: '#74C69D',
      bg: 'bg-[#74C69D]',
      text: 'text-[#74C69D]',
    },
  };

  const activeRadius = radiusConfig[radius];
  const activeAccent = accentConfig[accent];

  return (
    <section
      id="design-system"
      className="py-24 lg:py-32 border-b border-white/[0.06] bg-transparent relative"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Centered Comet-Style Section Heading */}
        <SubtleReveal className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs font-mono uppercase tracking-[0.22em] text-[#E2D5BE] mb-4">
            Design Systems
          </div>
          <h2 className="text-3xl sm:text-5xl font-normal tracking-[-0.025em] text-[#F3EFE6] leading-[1.1] mb-4">
            Reusable tokens,{' '}
            <span className="font-serif-editorial italic text-[#E2D5BE]">
              30% faster handoff.
            </span>
          </h2>
          <p className="text-base text-[#A39E93] leading-[1.75]">
            Interactive token preview showing how semantic color and geometry adapt cleanly across production interfaces.
          </p>
        </SubtleReveal>

        {/* Clean 2-Column Comet Glass Frame */}
        <SubtleReveal delay={0.05}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#0B0F19]/75 backdrop-blur-2xl rounded-3xl border border-white/[0.08] p-8 sm:p-10 shadow-[0_25px_70px_rgba(0,0,0,0.5)] items-center">
            {/* Left 5 Columns: Minimal Controls */}
            <div className="lg:col-span-5 space-y-7">
              {/* Accent Selector */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#A39E93] mb-3">
                  Accent Token
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {(['champagne', 'celestial', 'emerald'] as AccentTheme[]).map(
                    (key) => {
                      const item = accentConfig[key];
                      const isSelected = accent === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setAccent(key)}
                          className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-white/[0.08] border-[#E2D5BE] text-[#F3EFE6]'
                              : 'bg-[#07090E]/60 border-white/[0.07] text-[#A39E93] hover:text-[#F3EFE6]'
                          }`}
                        >
                          <span
                            className={`block w-3.5 h-3.5 rounded-full mb-2 ${item.bg}`}
                          />
                          <div className="text-xs font-medium">{item.name}</div>
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              {/* Corner Geometry Selector */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#A39E93] mb-3">
                  Surface Geometry
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {(['sharp', 'architectural', 'pill'] as RadiusScale[]).map(
                    (r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRadius(r)}
                        className={`px-3 py-2.5 rounded-xl border text-xs font-mono transition-all cursor-pointer ${
                          radius === r
                            ? 'bg-[#E2D5BE] text-[#07090E] border-[#E2D5BE] font-semibold'
                            : 'bg-[#07090E]/60 text-[#A39E93] border-white/[0.07] hover:text-[#F3EFE6]'
                        }`}
                      >
                        {radiusConfig[r].label}
                      </button>
                    )
                  )}
                </div>
              </div>

              <p className="text-xs font-mono text-[#A39E93] pt-2 border-t border-white/[0.06]">
                WCAG 2.1 AA Verified · Figma Variables · Zeplin &amp; Jira Ready
              </p>
            </div>

            {/* Right 7 Columns: Clean, Spacious Preview Card */}
            <div className="lg:col-span-7">
              <div
                className={`bg-[#07090E]/90 border border-white/[0.1] p-7 sm:p-8 transition-all duration-300 shadow-xl ${activeRadius.card}`}
              >
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#A39E93] mb-1.5">
                      <Sparkles className={`w-3.5 h-3.5 ${activeAccent.text}`} />
                      <span>Design System Component</span>
                    </div>
                    <h3 className="text-xl font-normal text-[#F3EFE6]">
                      AI-Accelerated Workflow Engine
                    </h3>
                  </div>
                  <span
                    className={`font-serif-editorial italic text-2xl ${activeAccent.text}`}
                  >
                    9 hrs/wk saved
                  </span>
                </div>

                {/* Single Clean Toggle Row */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] mb-6">
                  <div>
                    <div className="text-sm font-medium text-[#F3EFE6]">
                      Automated Prototyping Sync
                    </div>
                    <div className="text-xs text-[#A39E93] mt-0.5">
                      Claude Code, Antigravity &amp; Lovable integration
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={aiWorkflowEnabled}
                    onClick={() => setAiWorkflowEnabled(!aiWorkflowEnabled)}
                    className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer ${
                      aiWorkflowEnabled ? activeAccent.bg : 'bg-white/15'
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-[#07090E] transition-transform ${
                        aiWorkflowEnabled ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {/* Minimal Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
                  <span className="text-xs font-mono text-[#A39E93]">
                    Token: {activeAccent.hex}
                  </span>
                  <button
                    type="button"
                    className={`inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-[#07090E] transition-opacity hover:opacity-90 cursor-pointer ${activeAccent.bg} ${activeRadius.button}`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Apply System Token</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </SubtleReveal>
      </div>
    </section>
  );
};
