import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectVisual } from './VisualMarks';
import { SectionHeadingRule, ShieldCard } from './AtmosphereEffects';

export function ProjectsSection() {
  const featured = PROJECTS.filter((p) => p.featured);
  const more = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="border-b border-[#232730] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-medium text-[#F2B705]">02. Projects</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
            Featured Projects
          </h2>
          <SectionHeadingRule />
        </div>

        {/* Featured Projects (2 large cards) */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {featured.map((project) => (
            <ShieldCard
              key={project.id}
              className="flex flex-col rounded-xl border border-[#232730] bg-[#101216] transition-colors duration-200 hover:border-[#3A4150]"
            >
              {project.imageSrc ? (
                <div className="h-48 overflow-hidden border-b border-[#232730] bg-[#0B0D11] sm:h-52">
                  <img
                    src={project.imageSrc}
                    alt={project.imageAlt ?? project.title}
                    className="block h-full w-full object-cover"
                  />
                </div>
              ) : project.visualType ? (
                <div className="h-48 overflow-hidden border-b border-[#232730] bg-[#0B0D11] sm:h-52">
                  <ProjectVisual type={project.visualType} />
                </div>
              ) : null}

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F4F4F6]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A7B4]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-4 border-t border-[#232730] pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-mono text-xs leading-relaxed text-[#949BA9]">
                    {project.tags.join(' · ')}
                  </p>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[#F2B705] transition-colors hover:text-[#FFD042] whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      View Repository
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </ShieldCard>
          ))}
        </div>

        {/* More Projects (3 smaller cards) */}
        <div className="mt-14">
          <h3 className="border-b border-[#232730] pb-3 font-display text-lg font-semibold text-[#F4F4F6]">
            More Projects
          </h3>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((project) => (
              <ShieldCard
                key={project.id}
                className="flex flex-col justify-between rounded-xl border border-[#232730] bg-[#101216] p-6 transition-colors duration-200 hover:border-[#3A4150]"
              >
                <div>
                  <h4 className="font-display text-lg font-semibold tracking-tight text-[#F4F4F6]">
                    {project.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A7B4]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#232730] pt-4">
                  <p className="font-mono text-xs text-[#949BA9]">
                    {project.tags.join(' · ')}
                  </p>
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#F2B705] hover:text-[#FFD042] whitespace-nowrap shrink-0"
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
      </div>
    </section>
  );
}
