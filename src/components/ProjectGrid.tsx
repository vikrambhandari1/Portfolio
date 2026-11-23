import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { Project, DESIGNER_INFO } from '../data/portfolioData.ts';
import { ProjectMockup } from './illustrations/ProjectMockup.tsx';
import { SubtleReveal } from './SubtleReveal.tsx';

interface ProjectGridProps {
  projects: Project[];
  isEditing: boolean;
  onUpdateProject: (id: string, updated: Partial<Project>) => void;
  onSelectProject: (project: Project) => void;
}

export const ProjectGrid: React.FC<ProjectGridProps> = ({
  projects,
  isEditing,
  onUpdateProject,
  onSelectProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<
    'all' | 'saas' | 'web' | 'systems' | 'workflows'
  >('all');

  const categories = [
    { id: 'all', label: 'All Works' },
    { id: 'saas', label: 'Enterprise SaaS' },
    { id: 'systems', label: 'Design Systems' },
    { id: 'web', label: 'Fintech & Web' },
    { id: 'workflows', label: 'Mobile & Web' },
  ] as const;

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="selected-work"
      className="py-24 lg:py-32 border-b border-white/[0.06] bg-transparent relative"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Centered Comet-Style Section Header */}
        <SubtleReveal className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs font-mono uppercase tracking-[0.22em] text-[#E2D5BE] mb-4">
            Selected Works
          </div>
          <h2 className="text-3xl sm:text-5xl font-normal tracking-[-0.025em] text-[#F3EFE6] leading-[1.1] mb-6">
             Built for clarity{' '}
            <span className="font-serif-editorial italic text-[#E2D5BE]">
              at enterprise scale.
            </span>
          </h2>

          {/* Minimal Filter Bar + Behance Link */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <div
              role="tablist"
              aria-label="Filter projects"
              className="inline-flex flex-wrap items-center justify-center gap-1 bg-[#0B0F1A]/90 backdrop-blur-xl p-1.5 rounded-full border border-white/[0.08]"
            >
              {categories.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-[#E2D5BE] text-[#07090E] font-semibold'
                        : 'text-[#A39E93] hover:text-[#F3EFE6]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <a
              href={DESIGNER_INFO.social.behance}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.04] hover:bg-[#E2D5BE] text-[#E2D5BE] hover:text-[#07090E] border border-white/[0.1] text-xs font-mono transition-all"
            >
              <span>Behance</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </SubtleReveal>

        {/* Clean, Spacious 2-Column Comet Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <SubtleReveal
              key={project.id}
              delay={index * 0.05}
              className="group bg-[#0B0F19]/75 backdrop-blur-2xl rounded-3xl border border-white/[0.08] hover:border-[#E2D5BE]/40 transition-all duration-500 overflow-hidden flex flex-col shadow-[0_24px_70px_rgba(0,0,0,0.5)]"
            >
              {/* Clean Visual Stage */}
              <div
                onClick={() => !isEditing && onSelectProject(project)}
                className="h-64 sm:h-72 cursor-pointer overflow-hidden relative"
              >
                <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.02]">
                  <ProjectMockup projectId={project.id} />
                </div>
              </div>

              {/* Minimal, Uncluttered Card Body (Max 3 Data Points) */}
              <div className="p-8 sm:p-9 flex-1 flex flex-col justify-between">
                <div>
                  {/* 1. Eyebrow: Category & Golden Impact Metric */}
                  <div className="flex items-center justify-between gap-4 text-xs font-mono mb-3">
                    <span className="text-[#A39E93] uppercase tracking-wider">
                      {project.categoryLabel}
                    </span>
                    {isEditing ? (
                      <input
                        type="text"
                        value={project.impactMetric}
                        onChange={(e) =>
                          onUpdateProject(project.id, {
                            impactMetric: e.target.value,
                          })
                        }
                        aria-label="Project impact metric"
                        className="w-36 bg-[#07090E] border border-[#D4C5A9]/50 rounded px-2 py-0.5 text-xs text-[#E2D5BE] text-right"
                      />
                    ) : (
                      <span className="text-[#E2D5BE] font-medium">
                        {project.impactMetric}
                      </span>
                    )}
                  </div>

                  {/* 2. Project Title */}
                  {isEditing ? (
                    <input
                      type="text"
                      value={project.title}
                      onChange={(e) =>
                        onUpdateProject(project.id, {
                          title: e.target.value,
                        })
                      }
                      aria-label="Project title"
                      className="w-full text-xl font-medium text-[#F3EFE6] bg-[#07090E] border border-[#D4C5A9]/50 rounded px-2 py-1 mb-3"
                    />
                  ) : (
                    <h3
                      onClick={() => onSelectProject(project)}
                      className="text-2xl font-normal text-[#F3EFE6] tracking-[-0.015em] mb-3 cursor-pointer group-hover:text-[#E2D5BE] transition-colors leading-snug"
                    >
                      {project.title}
                    </h3>
                  )}

                  {/* 3. Concise 2-Line Summary */}
                  {isEditing ? (
                    <textarea
                      rows={2}
                      value={project.summary}
                      onChange={(e) =>
                        onUpdateProject(project.id, {
                          summary: e.target.value,
                        })
                      }
                      aria-label="Project summary"
                      className="w-full text-sm text-[#B8B2A6] bg-[#07090E] border border-[#D4C5A9]/50 rounded p-2 mb-6"
                    />
                  ) : (
                    <p className="text-sm text-[#A39E93] leading-[1.7] line-clamp-2 mb-7">
                      {project.summary}
                    </p>
                  )}
                </div>

                {/* Single Clean Action */}
                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <span className="text-xs text-[#A39E93]">
                    {project.client.split('(')[0].trim()}
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#E2D5BE] group-hover:text-[#F3EFE6] transition-colors cursor-pointer"
                  >
                    <span>Read Case Study</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </SubtleReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
