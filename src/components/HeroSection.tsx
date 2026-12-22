import { ArrowDownRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { HAS_RESUME_PDF, PROFILE } from '../data/portfolioData';
import { HeroStatisticalCanvas } from './VisualMarks';
import { HeroEmbers, OpenBookCandle, SectionHeadingRule } from './AtmosphereEffects';

export function HeroSection() {
  return (
    <>
      <section id="top" className="relative overflow-hidden border-b border-[#232730]">
        <HeroEmbers />
        <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-20 lg:pt-20">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-xs font-medium text-[#A1A7B4]">
                  <span className="name-molten-sweep font-semibold">{PROFILE.name}</span>
                  <span className="mx-2 text-[#454C5B]" aria-hidden="true">·</span>
                  {PROFILE.location}
                </p>

                <h1 className="mt-5 font-display text-[clamp(2.1rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#F4F4F6]">
                  {PROFILE.headline}
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A7B4]">
                  {PROFILE.intro}
                </p>
              </div>

              <div className="mt-9 space-y-6">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#projects"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#F2B705] px-5 py-2.5 text-sm font-semibold text-[#08090B] transition-colors duration-150 hover:bg-[#FFD042] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090B]"
                  >
                    View Projects
                    <ArrowDownRight className="h-4 w-4" />
                  </a>

                  {HAS_RESUME_PDF && (
                    <a
                      href={PROFILE.links.resumePdf}
                      download="Sumit_Kumar_Resume.pdf"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#2D3340] bg-[#101216] px-5 py-2.5 text-sm font-medium text-[#F4F4F6] transition-colors duration-150 hover:border-[#F2B705] hover:text-[#F2B705] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                    >
                      <Download className="h-4 w-4" />
                      Download Resume
                    </a>
                  )}

                  <a
                    href="#contact"
                    className="inline-flex min-h-[44px] items-center gap-2 border-b border-[#3A404D] px-1 text-sm font-medium text-[#F4F4F6] transition-colors duration-150 hover:border-[#F2B705] hover:text-[#F2B705] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                  >
                    <Mail className="h-4 w-4" />
                    Contact Me
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1 text-sm text-[#949BA9]">
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4F4F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] rounded-sm"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4F4F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] rounded-sm"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                  <a
                    href={`mailto:${PROFILE.links.email}`}
                    className="font-mono text-xs break-all transition-colors hover:text-[#F4F4F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] rounded-sm"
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
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="border-b border-[#232730] bg-[#0B0D10]/85 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-12 md:items-start">
            <div className="md:col-span-4">
              <p className="text-xs font-medium text-[#F2B705]">01. About</p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F4F4F6] sm:text-3xl">
                Where Statistics Meets Computing
              </h2>
              <SectionHeadingRule />
            </div>
            <div className="md:col-span-8">
              <p className="max-w-2xl text-base leading-relaxed text-[#D0D5DE] sm:text-lg">
                {PROFILE.about}
              </p>
              <OpenBookCandle />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
