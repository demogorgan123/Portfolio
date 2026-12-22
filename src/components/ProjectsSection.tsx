import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { ProjectVisual } from './VisualMarks';

const CATEGORIES: ProjectCategory[] = ['All', 'Research', 'Analytics', 'Community'];

interface ProjectsSectionProps {
  selectedProjectId: string | null;
  onSelectProject: (id: string | null) => void;
}

export function ProjectsSection({
  selectedProjectId,
  onSelectProject,
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const selectedProject: ProjectItem | undefined = PROJECTS.find(
    (p) => p.id === selectedProjectId
  );

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, onSelectProject]);

  return (
    <section id="projects" className="border-b border-[#232730] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[#F2B705]">01. Selected Work</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
              Research, Pipelines &amp; Initiatives
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A7B4] sm:text-base">
              Real academic research, open-source Python tooling, competitive analytics, and campus
              community building — sourced directly from Banaras Hindu University and GitHub.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#232730] bg-[#101216] p-1 self-start md:self-auto"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                    isActive
                      ? 'bg-[#1C2029] text-[#F2B705]'
                      : 'text-[#A1A7B4] hover:text-[#F4F4F6]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => {
            const isSpotlight = project.featured && activeCategory === 'All' && index === 0;
            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open details for ${project.title}`}
                className={`group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-[#232730] bg-[#101216] transition-colors duration-200 hover:border-[#3A4150] hover:bg-[#14171D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                  isSpotlight ? 'md:col-span-2' : ''
                }`}
              >
                <div
                  className={`overflow-hidden border-b border-[#232730] bg-[#0B0D11] ${
                    isSpotlight ? 'h-56 sm:h-64' : 'h-44'
                  }`}
                >
                  <ProjectVisual type={project.visualType} />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#787F8E]">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.organization}</span>
                    </div>

                    <h3
                      className={`mt-2.5 font-display font-semibold tracking-tight text-[#F4F4F6] transition-colors group-hover:text-[#F2B705] ${
                        isSpotlight ? 'text-2xl' : 'text-xl'
                      }`}
                    >
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#A1A7B4]">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#232730] pt-4">
                    <p className="truncate font-mono text-xs text-[#787F8E]">
                      {project.tools.slice(0, isSpotlight ? 4 : 3).join(' · ')}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#F4F4F6] transition-colors group-hover:text-[#F2B705] whitespace-nowrap shrink-0">
                      Details
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050608]/85 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => onSelectProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#2B303B] bg-[#101216] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-6 border-b border-[#232730] pb-5">
              <div>
                <p className="text-xs text-[#787F8E]">
                  {selectedProject.category}
                  <span className="mx-2" aria-hidden="true">·</span>
                  {selectedProject.role}
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span className="tabular-nums">{selectedProject.year}</span>
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F4F4F6] sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm text-[#A1A7B4]">{selectedProject.organization}</p>
              </div>

              <button
                type="button"
                onClick={() => onSelectProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#232730] text-[#A1A7B4] transition-colors hover:bg-[#16191F] hover:text-[#F4F4F6] shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 h-52 overflow-hidden rounded-lg border border-[#232730] bg-[#0B0D11]">
              <ProjectVisual type={selectedProject.visualType} />
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#D0D5DE] sm:text-base">
              {selectedProject.summary}
            </p>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div>
                <h4 className="font-display text-base font-semibold text-[#F4F4F6]">
                  Key Contributions
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A1A7B4]">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#F2B705] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display text-base font-semibold text-[#F4F4F6]">
                  Process &amp; Methodology
                </h4>
                <div className="mt-3 space-y-3">
                  {selectedProject.methodology.map((m) => (
                    <div key={m.step} className="border-b border-[#232730] pb-3 last:border-b-0 last:pb-0">
                      <p className="font-mono text-xs font-medium text-[#F2B705]">{m.step}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#A1A7B4]">{m.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-[#232730] pt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-xs text-[#787F8E]">
                Tools: {selectedProject.tools.join(' · ')}
              </p>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {selectedProject.repoUrl && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-[#F2B705] px-4 py-2 text-xs font-semibold text-[#08090B] transition-colors hover:bg-[#FFD042] whitespace-nowrap"
                  >
                    <Github className="h-3.5 w-3.5" />
                    View on GitHub
                  </a>
                )}
                {selectedProject.externalUrl && (
                  <a
                    href={selectedProject.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-[#2D3340] px-4 py-2 text-xs font-medium text-[#F4F4F6] transition-colors hover:border-[#F2B705] hover:text-[#F2B705] whitespace-nowrap"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    View on LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
