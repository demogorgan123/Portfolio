import { ArrowDownRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { HAS_RESUME_PDF, PROFILE } from '../data/portfolioData';
import { HeroStatisticalCanvas } from './VisualMarks';
import {
  HeroEmbers,
  HeroTimeRings,
  OpenBookCandle,
  ScrollReveal,
  SectionHeadingRule,
} from './AtmosphereEffects';

export function HeroSection() {
  return (
    <>
      <section id="top" className="hero-ambient-glow relative overflow-hidden border-b border-[#2A354D] bg-[#0D111A]">
        <HeroTimeRings />
        <HeroEmbers />
        <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-sm font-medium text-[#CBD5E1]">
                  <span className="name-molten-sweep text-base font-bold">{PROFILE.name}</span>
                  <span className="mx-2 text-[#64748B]" aria-hidden="true">·</span>
                  {PROFILE.location}
                </p>

                <h1 className="gradient-heading mt-5 font-display text-[clamp(2.2rem,4.2vw,3.65rem)] font-bold leading-[1.08] tracking-tight">
                  {PROFILE.headline}
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E2E8F0] sm:text-[17px]">
                  {PROFILE.intro}
                </p>
              </div>

              <div className="mt-9 space-y-6">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#projects"
                    className="btn-ember-gradient inline-flex min-h-[46px] items-center gap-2 rounded-md px-5 py-2.5 text-[15px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D111A]"
                  >
                    View Projects
                    <ArrowDownRight className="h-4 w-4" />
                  </a>

                  {HAS_RESUME_PDF && (
                    <a
                      href={PROFILE.links.resumePdf}
                      download="Sumit_Kumar_Resume.pdf"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[#3B4B6B] bg-[#182032]/80 px-5 py-2.5 text-[15px] font-medium text-[#F1F5F9] transition-colors duration-150 hover:border-[#7DD3FC] hover:text-[#7DD3FC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                    >
                      <Download className="h-4 w-4" />
                      Download Resume
                    </a>
                  )}

                  <a
                    href="#contact"
                    className="inline-flex min-h-[46px] items-center gap-2 border-b border-[#475569] px-1 text-[15px] font-medium text-[#F1F5F9] transition-colors duration-150 hover:border-[#7DD3FC] hover:text-[#7DD3FC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                  >
                    <Mail className="h-4 w-4" />
                    Contact Me
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1 text-sm text-[#CBD5E1]">
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FBBF24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] rounded-sm"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#7DD3FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] rounded-sm"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                  <a
                    href={`mailto:${PROFILE.links.email}`}
                    className="font-mono text-[13px] break-all transition-colors hover:text-[#FBBF24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] rounded-sm"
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
      <section id="about" className="relative border-b border-[#2A354D] bg-[#121826]/92 py-16 lg:py-22">
        <ScrollReveal className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-12 md:items-start">
            <div className="heading-ambient-glow md:col-span-4">
              <p className="relative z-10 text-sm font-semibold text-[#FBBF24]">01. About</p>
              <h2 className="gradient-heading relative z-10 mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                Where Statistics Meets Computing
              </h2>
              <div className="relative z-10">
                <SectionHeadingRule />
              </div>
            </div>
            <div className="md:col-span-8 flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
              <div className="flex-1 min-w-0">
                <p className="max-w-xl text-base leading-relaxed text-[#E2E8F0] sm:text-lg">
                  {PROFILE.about}
                </p>
                <OpenBookCandle />
              </div>

              <div className="rich-card w-56 shrink-0 self-start overflow-hidden rounded-2xl p-1.5 sm:w-60">
                <div className="relative z-10 overflow-hidden rounded-xl border border-[#2A354D] bg-[#0F1624]">
                  <img
                    src={PROFILE.photo}
                    alt={`Portrait of ${PROFILE.name}`}
                    className="block aspect-square w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
