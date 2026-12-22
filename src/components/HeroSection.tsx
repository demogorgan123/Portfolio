import { ArrowDownRight, FileText, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { HeroStatisticalCanvas } from './VisualMarks';

export function HeroSection() {
  return (
    <section id="top" className="border-b border-[#232730]">
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-14 lg:px-8 lg:pb-20 lg:pt-20">
        {/* Split-screen hero with matched column heights */}
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium text-[#A1A7B4]">
                {PROFILE.shortRole}
                <span className="mx-2 text-[#454C5B]" aria-hidden="true">·</span>
                {PROFILE.affiliation}
                <span className="mx-2 text-[#454C5B]" aria-hidden="true">·</span>
                Varanasi
              </p>

              <h1 className="mt-5 font-display text-[clamp(2.4rem,4.4vw,3.85rem)] font-bold leading-[1.06] tracking-tight text-[#F4F4F6]">
                {PROFILE.headline}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A7B4]">
                {PROFILE.summary}
              </p>
            </div>

            <div className="mt-9 space-y-6">
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-md bg-[#F2B705] px-5 py-3 text-sm font-semibold text-[#08090B] transition-colors duration-150 hover:bg-[#FFD042] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090B]"
                >
                  Explore Projects
                  <ArrowDownRight className="h-4 w-4" />
                </a>

                <a
                  href="#resume"
                  className="inline-flex items-center gap-2 border-b border-[#3A404D] pb-1 text-sm font-medium text-[#F4F4F6] transition-colors duration-150 hover:border-[#F2B705] hover:text-[#F2B705] whitespace-nowrap shrink-0"
                >
                  <FileText className="h-4 w-4" />
                  View Resume
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2 text-sm text-[#787F8E]">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4F4F6]"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4F4F6]"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
                <a
                  href={`mailto:${PROFILE.links.email}`}
                  className="font-mono text-xs transition-colors hover:text-[#F4F4F6]"
                >
                  {PROFILE.links.email}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroStatisticalCanvas />
          </div>
        </div>

        {/* Full-width 4-column proof strip below the split */}
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-[#232730] pt-10 md:grid-cols-4">
          {PROFILE.stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-2xl font-bold tracking-tight text-[#F4F4F6] tabular-nums sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs text-[#787F8E]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Quiet editorial marquee ribbon */}
      <div className="overflow-hidden border-t border-[#232730] bg-[#0C0E12] py-3" aria-hidden="true">
        <div className="flex w-max animate-marquee-slow items-center gap-8 text-xs font-medium text-[#787F8E] whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8">
              <span>SEER Cancer Research</span>
              <span className="text-[#3C4250]">·</span>
              <span>Python &amp; pandas Pipelines</span>
              <span className="text-[#3C4250]">·</span>
              <span>Descriptive &amp; Survival Analysis</span>
              <span className="text-[#3C4250]">·</span>
              <span>Department of Statistics, BHU</span>
              <span className="text-[#3C4250]">·</span>
              <span>The Debuggers Coding Club</span>
              <span className="text-[#3C4250]">·</span>
              <span>Reproducible Jupyter Workflows</span>
              <span className="text-[#3C4250]">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
