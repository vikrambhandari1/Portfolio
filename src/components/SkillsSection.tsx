import React from 'react';
import { Layers, Terminal, Compass, Cpu } from 'lucide-react';
import { SKILL_CATEGORIES, DESIGNER_INFO } from '../data/portfolioData.ts';
import { SubtleReveal } from './SubtleReveal.tsx';

export const SkillsSection: React.FC = () => {
  const icons = [Compass, Layers, Terminal, Cpu];

  return (
    <section
      id="skills"
      className="py-24 lg:py-32 border-b border-white/[0.06] bg-transparent relative"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Centered Comet-Style Section Header */}
        <SubtleReveal className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs font-mono uppercase tracking-[0.22em] text-[#E2D5BE] mb-4">
            Capabilities &amp; Tools
          </div>
          <h2 className="text-3xl sm:text-5xl font-normal tracking-[-0.025em] text-[#F3EFE6] leading-[1.1] mb-4">
            Full-lifecycle craft,{' '}
            <span className="font-serif-editorial italic text-[#E2D5BE]">
              accelerated by AI.
            </span>
          </h2>
          <p className="text-base text-[#A39E93] leading-[1.75]">
            {DESIGNER_INFO.allTools.join(' · ')}
          </p>
        </SubtleReveal>

        {/* Clean 2x2 Comet Bento Grid (No Nested Clutter) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SKILL_CATEGORIES.map((category, idx) => {
            const IconComponent = icons[idx % icons.length];
            return (
              <SubtleReveal
                key={category.title}
                delay={idx * 0.05}
                className="bg-[#0B0F19]/75 backdrop-blur-2xl rounded-3xl border border-white/[0.08] hover:border-[#E2D5BE]/35 transition-colors p-8 sm:p-9 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#E2D5BE]">
                      0{idx + 1}
                    </span>
                    <IconComponent className="w-5 h-5 text-[#E2D5BE]" />
                  </div>

                  <h3 className="text-2xl font-normal text-[#F3EFE6] tracking-[-0.015em] mb-3">
                    {category.title}
                  </h3>

                  <p className="text-sm text-[#A39E93] leading-[1.7] mb-7">
                    {category.description}
                  </p>
                </div>

                {/* Clean 4-Item Skill List */}
                <div className="pt-5 border-t border-white/[0.06] space-y-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-[#F3EFE6]/90">{skill.name}</span>
                      <span className="text-xs font-mono text-[#E2D5BE]">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </SubtleReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
