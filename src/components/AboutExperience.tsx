import React from 'react';
import { GraduationCap, Award } from 'lucide-react';
import {
  ExperienceItem,
  DESIGNER_INFO,
} from '../data/portfolioData.ts';
import { SubtleReveal } from './SubtleReveal.tsx';

interface AboutExperienceProps {
  experiences: ExperienceItem[];
  isEditing: boolean;
  onUpdateExperience: (index: number, updated: Partial<ExperienceItem>) => void;
}

export const AboutExperience: React.FC<AboutExperienceProps> = ({
  experiences,
  isEditing,
  onUpdateExperience,
}) => {
  return (
    <section
      id="experience"
      className="py-24 lg:py-32 border-b border-white/[0.06] bg-transparent relative"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Centered Comet-Style Section Header */}
        <SubtleReveal className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs font-mono uppercase tracking-[0.22em] text-[#E2D5BE] mb-4">
            Experience
          </div>
          <h2 className="text-3xl sm:text-5xl font-normal tracking-[-0.025em] text-[#F3EFE6] leading-[1.1] mb-4">
            6+ years of{' '}
            <span className="font-serif-editorial italic text-[#E2D5BE]">
              product leadership.
            </span>
          </h2>
          <p className="text-base text-[#A39E93] leading-[1.75]">
            Delivering measurable outcomes across enterprise SaaS, fintech, and cross-platform mobile applications.
          </p>
        </SubtleReveal>

        {/* Clean, Spacious Experience Cards */}
        <div className="space-y-6 mb-14">
          {experiences.map((exp, idx) => (
            <SubtleReveal
              key={idx}
              delay={idx * 0.05}
              className="bg-[#0B0F19]/75 backdrop-blur-2xl rounded-3xl border border-white/[0.08] hover:border-[#E2D5BE]/35 transition-colors p-8 sm:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                {/* Left 4 Cols: Period, Company & Role */}
                <div className="lg:col-span-4 space-y-1.5">
                  {isEditing ? (
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={exp.period}
                        onChange={(e) =>
                          onUpdateExperience(idx, { period: e.target.value })
                        }
                        aria-label="Employment period"
                        className="w-full text-xs font-mono text-[#E2D5BE] bg-[#07090E] border border-[#D4C5A9]/50 rounded px-2 py-1"
                      />
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) =>
                          onUpdateExperience(idx, { company: e.target.value })
                        }
                        aria-label="Company name"
                        className="w-full text-xl font-medium text-[#F3EFE6] bg-[#07090E] border border-[#D4C5A9]/50 rounded px-2 py-1"
                      />
                      <input
                        type="text"
                        value={exp.role}
                        onChange={(e) =>
                          onUpdateExperience(idx, { role: e.target.value })
                        }
                        aria-label="Role title"
                        className="w-full text-sm text-[#A39E93] bg-[#07090E] border border-[#D4C5A9]/50 rounded px-2 py-1"
                      />
                    </div>
                  ) : (
                    <>
                      <div className="text-xs font-mono uppercase tracking-wider text-[#E2D5BE]">
                        {exp.period}
                      </div>
                      <h3 className="text-2xl font-normal text-[#F3EFE6] tracking-[-0.015em]">
                        {exp.company}
                      </h3>
                      <div className="text-sm text-[#A39E93]">{exp.role}</div>
                    </>
                  )}
                </div>

                {/* Right 8 Cols: Concise Summary & Top 3 Highlights */}
                <div className="lg:col-span-8 space-y-4">
                  {isEditing ? (
                    <textarea
                      rows={2}
                      value={exp.description}
                      onChange={(e) =>
                        onUpdateExperience(idx, { description: e.target.value })
                      }
                      aria-label="Role summary"
                      className="w-full text-base text-[#F3EFE6] bg-[#07090E] border border-[#D4C5A9]/50 rounded p-2"
                    />
                  ) : (
                    <p className="text-base text-[#F3EFE6] leading-[1.7]">
                      {exp.description}
                    </p>
                  )}

                  <ul className="space-y-2 pt-2 border-t border-white/[0.06]">
                    {exp.achievements.slice(0, 3).map((ach, achIdx) => (
                      <li
                        key={achIdx}
                        className="flex items-start gap-3 text-sm text-[#A39E93] leading-[1.65]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E2D5BE] shrink-0 mt-2" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SubtleReveal>
          ))}
        </div>

        {/* Minimal 3-Column Row for Education & Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SubtleReveal className="bg-[#0B0F19]/75 backdrop-blur-2xl rounded-3xl border border-white/[0.08] p-7 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#E2D5BE] mb-4">
              <span>Education</span>
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-lg font-normal text-[#F3EFE6] mb-1">
                {DESIGNER_INFO.education.degree}
              </h4>
              <p className="text-sm text-[#A39E93]">
                {DESIGNER_INFO.education.institution},{' '}
                {DESIGNER_INFO.education.university}
              </p>
            </div>
          </SubtleReveal>

          {DESIGNER_INFO.certifications.map((cert, idx) => (
            <SubtleReveal
              key={cert.title}
              delay={(idx + 1) * 0.05}
              className="bg-[#0B0F19]/75 backdrop-blur-2xl rounded-3xl border border-white/[0.08] p-7 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#E2D5BE] mb-4">
                <span>Certification · {cert.date}</span>
                <Award className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-lg font-normal text-[#F3EFE6] mb-1">
                  {cert.title}
                </h4>
                <p className="text-sm text-[#A39E93]">{cert.issuer}</p>
              </div>
            </SubtleReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
