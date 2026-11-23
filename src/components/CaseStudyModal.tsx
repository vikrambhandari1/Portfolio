import React, { useEffect, useState } from 'react';
import {
  X,
  CheckCircle2,
  Layers,
  Sparkles,
  TrendingUp,
  Edit3,
  Check,
  Quote,
} from 'lucide-react';
import { Project } from '../data/portfolioData.ts';
import { ProjectMockup } from './illustrations/ProjectMockup.tsx';

interface CaseStudyModalProps {
  project: Project | null;
  isEditing: boolean;
  onToggleEdit: () => void;
  onUpdateProject: (id: string, updated: Partial<Project>) => void;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  isEditing,
  onToggleEdit,
  onUpdateProject,
  onClose,
}) => {
  const [activeChapter, setActiveChapter] = useState<number>(1);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const { caseStudy } = project;

  const chapters = [
    { id: 1, label: '01. Context & Problem' },
    { id: 2, label: '02. Research & Insights' },
    { id: 3, label: '03. IA & System Spec' },
    { id: 4, label: '04. Solution & Prototype' },
    { id: 5, label: '05. Quantified Impact' },
  ];

  const scrollToChapter = (id: number) => {
    setActiveChapter(id);
    const el = document.getElementById(`cs-chapter-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#04060A]/85 backdrop-blur-xl animate-fadeIn"
    >
      {/* Modal Container */}
      <div className="bg-[#0B0F19] text-[#F3EFE6] border border-white/[0.12] rounded-2xl w-full max-w-6xl max-h-[92vh] flex flex-col overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.8)]">
        {/* Sticky Top Bar */}
        <div className="px-6 py-4 bg-[#07090E]/90 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 text-xs font-mono text-[#A39E93]">
            <span className="text-[#E2D5BE] font-semibold uppercase">
              {project.categoryLabel}
            </span>
            <span className="text-white/25">·</span>
            <span>{project.client}</span>
            <span className="text-white/25">·</span>
            <span>{project.year}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onToggleEdit}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono border transition-colors cursor-pointer ${
                isEditing
                  ? 'bg-[#E2D5BE] text-[#07090E] border-[#E2D5BE] font-semibold'
                  : 'bg-white/[0.05] text-[#D4C5A9] border-white/[0.12] hover:text-[#F3EFE6]'
              }`}
            >
              {isEditing ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Done Editing</span>
                </>
              ) : (
                <>
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Case Study</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study modal"
              className="p-2 rounded-full bg-white/[0.05] border border-white/[0.1] text-[#C8C2B8] hover:text-[#F3EFE6] hover:bg-white/[0.12] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Chapter Navigation Bar */}
        <div className="px-6 py-2.5 bg-[#090C14] border-b border-white/[0.07] flex items-center gap-2 overflow-x-auto shrink-0">
          {chapters.map((chap) => (
            <button
              key={chap.id}
              type="button"
              onClick={() => scrollToChapter(chap.id)}
              className={`px-3 py-1 rounded-full text-xs font-mono whitespace-nowrap transition-colors cursor-pointer ${
                activeChapter === chap.id
                  ? 'bg-[#E2D5BE] text-[#07090E] font-semibold'
                  : 'text-[#A39E93] hover:text-[#F3EFE6]'
              }`}
            >
              {chap.label}
            </button>
          ))}
        </div>

        {/* Scrollable Case Study Content */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-14">
          {/* Header Banner & Mockup Stage */}
          <div className="space-y-6">
            <div className="max-w-3xl">
              {isEditing ? (
                <input
                  type="text"
                  value={project.title}
                  onChange={(e) =>
                    onUpdateProject(project.id, { title: e.target.value })
                  }
                  aria-label="Case study title"
                  className="w-full text-2xl sm:text-4xl font-semibold text-[#F3EFE6] bg-[#07090E] border border-[#D4C5A9]/50 rounded px-3 py-1.5 mb-2"
                />
              ) : (
                <h2
                  id="case-study-modal-title"
                  className="text-2xl sm:text-4xl font-normal text-[#F3EFE6] tracking-[-0.02em] mb-2"
                >
                  {project.title}
                </h2>
              )}

              {isEditing ? (
                <input
                  type="text"
                  value={project.subtitle}
                  onChange={(e) =>
                    onUpdateProject(project.id, { subtitle: e.target.value })
                  }
                  aria-label="Case study subtitle"
                  className="w-full text-base text-[#C8C2B8] bg-[#07090E] border border-[#D4C5A9]/50 rounded px-3 py-1"
                />
              ) : (
                <p className="text-base sm:text-lg font-serif-editorial italic text-[#E2D5BE]">
                  {project.subtitle}
                </p>
              )}
            </div>

            {/* Metadata Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-[#07090E]/90 border border-white/[0.08] text-xs font-mono">
              <div>
                <span className="text-[#A39E93] block mb-0.5">CLIENT / ORG</span>
                <span className="text-[#F3EFE6] font-semibold">
                  {project.client}
                </span>
              </div>
              <div>
                <span className="text-[#A39E93] block mb-0.5">ROLE</span>
                <span className="text-[#F3EFE6] font-semibold">
                  {project.role}
                </span>
              </div>
              <div>
                <span className="text-[#A39E93] block mb-0.5">TIMELINE</span>
                <span className="text-[#F3EFE6] font-semibold">
                  {project.year}
                </span>
              </div>
              <div>
                <span className="text-[#A39E93] block mb-0.5">PRIMARY OUTCOME</span>
                <span className="text-[#E2D5BE] font-semibold">
                  {project.impactMetric}
                </span>
              </div>
            </div>

            {/* Interactive Visual Artifact */}
            <div className="h-72 sm:h-80 rounded-xl overflow-hidden border border-white/[0.1]">
              <ProjectMockup projectId={project.id} />
            </div>
          </div>

          {/* Chapter 01: Context & Problem */}
          <div
            id="cs-chapter-1"
            className="pt-8 border-t border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            <div className="lg:col-span-4">
              <div className="text-xs font-mono text-[#E2D5BE] uppercase tracking-wider mb-1">
                CHAPTER 01
              </div>
              <h3 className="text-xl font-medium text-[#F3EFE6]">
                Business Context &amp; Core Challenge
              </h3>
            </div>
            <div className="lg:col-span-8 space-y-5">
              <div className="p-5 rounded-xl bg-[#07090E]/80 border border-white/[0.07]">
                <div className="text-xs font-mono uppercase text-[#A39E93] mb-2">
                  Project Context
                </div>
                {isEditing ? (
                  <textarea
                    rows={3}
                    value={caseStudy.context}
                    onChange={(e) =>
                      onUpdateProject(project.id, {
                        caseStudy: { ...caseStudy, context: e.target.value },
                      })
                    }
                    aria-label="Project context"
                    className="w-full text-sm text-[#C8C2B8] bg-[#0B0F19] border border-[#D4C5A9]/50 rounded p-2"
                  />
                ) : (
                  <p className="text-sm text-[#C8C2B8] leading-[1.75]">
                    {caseStudy.context}
                  </p>
                )}
              </div>

              <div className="p-5 rounded-xl bg-[#07090E]/80 border border-white/[0.07]">
                <div className="text-xs font-mono uppercase text-[#A39E93] mb-2">
                  The Friction &amp; Challenge
                </div>
                {isEditing ? (
                  <textarea
                    rows={3}
                    value={caseStudy.challenge}
                    onChange={(e) =>
                      onUpdateProject(project.id, {
                        caseStudy: { ...caseStudy, challenge: e.target.value },
                      })
                    }
                    aria-label="Project challenge"
                    className="w-full text-sm text-[#C8C2B8] bg-[#0B0F19] border border-[#D4C5A9]/50 rounded p-2"
                  />
                ) : (
                  <p className="text-sm text-[#C8C2B8] leading-[1.75]">
                    {caseStudy.challenge}
                  </p>
                )}
              </div>

              <div className="p-5 rounded-xl bg-[#121829] text-[#F3EFE6] border border-[#E2D5BE]/30">
                <div className="text-xs font-mono uppercase text-[#E2D5BE] mb-1.5">
                  Core Problem Statement
                </div>
                <p className="text-sm sm:text-base font-serif-editorial italic text-[#F3EFE6] leading-relaxed">
                  {caseStudy.problemStatement}
                </p>
              </div>
            </div>
          </div>

          {/* Chapter 02: Research & Insights */}
          <div
            id="cs-chapter-2"
            className="pt-8 border-t border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            <div className="lg:col-span-4">
              <div className="text-xs font-mono text-[#E2D5BE] uppercase tracking-wider mb-1">
                CHAPTER 02
              </div>
              <h3 className="text-xl font-medium text-[#F3EFE6]">
                Discovery &amp; Research Findings
              </h3>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {caseStudy.researchInsights.map((insight, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-[#07090E]/80 border border-white/[0.07] flex flex-col justify-between"
                >
                  <div className="text-3xl font-serif-editorial italic text-[#E2D5BE] mb-3">
                    {insight.stat}
                  </div>
                  <p className="text-xs text-[#C8C2B8] leading-relaxed">
                    {insight.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Chapter 03: Information Architecture & Tokens */}
          <div
            id="cs-chapter-3"
            className="pt-8 border-t border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            <div className="lg:col-span-4">
              <div className="text-xs font-mono text-[#E2D5BE] uppercase tracking-wider mb-1">
                CHAPTER 03
              </div>
              <h3 className="text-xl font-medium text-[#F3EFE6]">
                Architecture &amp; System Specs
              </h3>
            </div>
            <div className="lg:col-span-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {caseStudy.architecturePoints.map((pt, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl bg-[#07090E]/80 border border-white/[0.07]"
                  >
                    <Layers className="w-4 h-4 text-[#E2D5BE] mb-2.5" />
                    <h4 className="text-sm font-semibold text-[#F3EFE6] mb-1.5">
                      {pt.title}
                    </h4>
                    <p className="text-xs text-[#C8C2B8] leading-relaxed">
                      {pt.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-5 rounded-xl bg-[#07090E]/80 border border-white/[0.07]">
                <div className="text-xs font-mono uppercase text-[#A39E93] mb-3">
                  Design Tokens &amp; Technical Specifications
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {caseStudy.tokensUsed.map((token, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-2.5 rounded bg-[#0B0F19] border border-white/[0.06] text-xs font-mono"
                    >
                      <span className="text-[#A39E93]">{token.category}</span>
                      <span className="text-[#E2D5BE] font-medium">
                        {token.spec}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Chapter 04: Key Innovations */}
          <div
            id="cs-chapter-4"
            className="pt-8 border-t border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            <div className="lg:col-span-4">
              <div className="text-xs font-mono text-[#E2D5BE] uppercase tracking-wider mb-1">
                CHAPTER 04
              </div>
              <h3 className="text-xl font-medium text-[#F3EFE6]">
                Key UX &amp; Product Innovations
              </h3>
            </div>
            <div className="lg:col-span-8 space-y-3">
              {caseStudy.keyInnovations.map((innovation, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#07090E]/80 border border-white/[0.07] flex items-start gap-3"
                >
                  <Sparkles className="w-4 h-4 text-[#E2D5BE] shrink-0 mt-0.5" />
                  <p className="text-sm text-[#F3EFE6]/90 leading-relaxed">
                    {innovation}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Chapter 05: Quantified Impact & Before/After */}
          <div
            id="cs-chapter-5"
            className="pt-8 border-t border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            <div className="lg:col-span-4">
              <div className="text-xs font-mono text-[#E2D5BE] uppercase tracking-wider mb-1">
                CHAPTER 05
              </div>
              <h3 className="text-xl font-medium text-[#F3EFE6]">
                Before &amp; After Telemetry
              </h3>
            </div>
            <div className="lg:col-span-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {caseStudy.beforeAfter.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl bg-[#07090E]/80 border border-white/[0.07]"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-[#F3EFE6]">
                        {item.metric}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#74C69D]">
                        <TrendingUp className="w-3.5 h-3.5" />
                        {item.change}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/[0.07] text-xs font-mono">
                      <div>
                        <span className="text-[#A39E93] block text-[10px]">
                          BEFORE
                        </span>
                        <span className="text-[#C8C2B8]">{item.before}</span>
                      </div>
                      <div>
                        <span className="text-[#A39E93] block text-[10px]">
                          AFTER REDESIGN
                        </span>
                        <span className="text-[#E2D5BE] font-bold">
                          {item.after}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {caseStudy.testimonial && (
                <div className="p-6 rounded-xl bg-[#07090E] border border-[#E2D5BE]/25 space-y-3">
                  <Quote className="w-5 h-5 text-[#E2D5BE]" />
                  <p className="text-base font-serif-editorial italic text-[#F3EFE6] leading-relaxed">
                    “{caseStudy.testimonial.quote}”
                  </p>
                  <div className="text-xs font-mono text-[#A39E93]">
                    — {caseStudy.testimonial.author}, {caseStudy.testimonial.role} (
                    {caseStudy.testimonial.company})
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-[#07090E]/90 border-t border-white/[0.08] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-xs font-mono text-[#74C69D]">
            <CheckCircle2 className="w-4 h-4" />
            <span>Production Case Study · Verified UX Outcomes</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-[#E2D5BE] hover:bg-[#F3EFE6] text-[#07090E] text-xs font-mono font-semibold transition-colors cursor-pointer"
          >
            Close Case Study
          </button>
        </div>
      </div>
    </div>
  );
};
