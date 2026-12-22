import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Github, X, ZoomIn } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectVisual } from './VisualMarks';
import {
  CountUpNumber,
  ScrollReveal,
  SectionHeadingRule,
  ShieldCard,
} from './AtmosphereEffects';

function renderProjectDescription(id: string, description: string) {
  if (id === 'seer-cancer-analysis' && description.includes('4.2 million')) {
    const [before, after] = description.split('4.2 million');
    return (
      <>
        {before}
        <CountUpNumber
          target={4.2}
          decimals={1}
          suffix=" million"
          className="font-semibold text-[#FBBF24]"
        />
        {after}
      </>
    );
  }
  return description;
}

export function ProjectsSection() {
  const [enlargedImage, setEnlargedImage] = useState<{ src: string; alt: string } | null>(null);
  const featured = PROJECTS.filter((p) => p.featured);
  const more = PROJECTS.filter((p) => !p.featured);

  useEffect(() => {
    if (!enlargedImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setEnlargedImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enlargedImage]);

  return (
    <section id="projects" className="relative border-b border-[#2A354D] bg-[#0D111A]/90 py-20 lg:py-24">
      <ScrollReveal className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="heading-ambient-glow">
          <p className="relative z-10 text-sm font-semibold text-[#FBBF24]">02. Projects</p>
          <h2 className="gradient-heading relative z-10 mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Featured Projects
          </h2>
          <div className="relative z-10">
            <SectionHeadingRule />
          </div>
        </div>

        {/* Featured Projects (2 large cards) */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {featured.map((project) => (
            <ShieldCard
              key={project.id}
              className="rich-card flex flex-col rounded-xl"
            >
              {project.imageSrc ? (
                <button
                  type="button"
                  onClick={() =>
                    setEnlargedImage({
                      src: project.imageSrc!,
                      alt: project.imageAlt ?? project.title,
                    })
                  }
                  aria-label={`Enlarge image: ${project.imageAlt ?? project.title}`}
                  className="group relative z-10 block w-full cursor-zoom-in overflow-hidden border-b border-[#2A354D] bg-[#0B0F17] p-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FBBF24]"
                >
                  <img
                    src={project.imageSrc}
                    alt={project.imageAlt ?? project.title}
                    className="block h-auto w-full object-contain"
                  />
                  <span
                    aria-hidden="true"
                    className="print-hide absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-md border border-[#334361] bg-[#0D111A]/90 px-2.5 py-1 text-xs font-medium text-[#E2E8F0] backdrop-blur-sm transition-colors group-hover:border-[#FBBF24] group-hover:text-[#FBBF24]"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                    Tap to enlarge
                  </span>
                </button>
              ) : project.visualType ? (
                <div className="relative z-10 h-48 overflow-hidden border-b border-[#2A354D] bg-[#101726] sm:h-52">
                  <ProjectVisual type={project.visualType} />
                </div>
              ) : null}

              <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F8FAFC]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#E2E8F0]">
                    {renderProjectDescription(project.id, project.description)}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-4 border-t border-[#2A354D] pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#334361] bg-[#121B2E]/90 px-2.5 py-1 font-mono text-[13px] text-[#CBD5E1]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1.5 text-sm font-semibold text-[#FBBF24] transition-colors hover:text-[#F97316] whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
                    >
                      <Github className="h-4 w-4" />
                      View Repository
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </ShieldCard>
          ))}
        </div>

        {/* More Projects (3 smaller cards) */}
        <div className="mt-14">
          <h3 className="border-b border-[#2A354D] pb-3 font-display text-xl font-semibold text-[#F8FAFC]">
            More Projects
          </h3>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((project) => (
              <ShieldCard
                key={project.id}
                className="rich-card flex flex-col justify-between rounded-xl p-6"
              >
                <div className="relative z-10">
                  <h4 className="font-display text-xl font-semibold tracking-tight text-[#F8FAFC]">
                    {project.title}
                  </h4>
                  <p className="mt-2.5 text-base leading-relaxed text-[#CBD5E1]">
                    {project.description}
                  </p>
                </div>

                <div className="relative z-10 mt-5 flex items-center justify-between gap-3 border-t border-[#2A354D] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[#334361] bg-[#121B2E]/90 px-2 py-0.5 font-mono text-[13px] text-[#CBD5E1]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-[#FBBF24] hover:text-[#F97316] whitespace-nowrap shrink-0"
                    >
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </ShieldCard>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* Enlarged chart lightbox modal */}
      {enlargedImage &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged project figure"
            onClick={() => setEnlargedImage(null)}
            className="print-hide fixed inset-0 z-50 flex items-center justify-center bg-[#060910]/92 p-4 backdrop-blur-sm sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-2xl border border-[#334361] bg-[#0B0F17] p-3 shadow-2xl sm:p-5"
            >
              <button
                type="button"
                onClick={() => setEnlargedImage(null)}
                aria-label="Close enlarged image"
                className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#334361] bg-[#0D111A]/90 text-[#F1F5F9] transition-colors hover:border-[#FBBF24] hover:text-[#FBBF24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={enlargedImage.src}
                alt={enlargedImage.alt}
                className="mx-auto block max-h-[82vh] w-full object-contain"
              />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
