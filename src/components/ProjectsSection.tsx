import { ArrowUpRight, Github } from 'lucide-react';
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
  const featured = PROJECTS.filter((p) => p.featured);
  const more = PROJECTS.filter((p) => !p.featured);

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
                <div className="relative z-10 h-48 overflow-hidden border-b border-[#2A354D] bg-[#101726] sm:h-52">
                  <img
                    src={project.imageSrc}
                    alt={project.imageAlt ?? project.title}
                    className="block h-full w-full object-cover"
                  />
                </div>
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
    </section>
  );
}
