import { ArrowDownRight, Download, Mail } from 'lucide-react';
import { HAS_RESUME_PDF, PROFILE } from '../data/portfolioData';
import { GaltonBoard } from './GaltonBoard';
import { HeroEmbers, OpenBookCandle } from './AtmosphereEffects';

export function HeroSection() {
  return (
    <>
      <section
        id="top"
        className="hero-ambient-glow relative overflow-hidden bg-[#0D111A]"
      >
        <div className="print-hide pointer-events-none absolute inset-0 z-0 hidden lg:block">
          <GaltonBoard variant="desktop" />
        </div>
        <HeroEmbers />

        <div className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-20 sm:px-6 lg:px-8 lg:pb-32 lg:pt-28">
          <div className="max-w-2xl">
            <p className="name-molten-sweep font-display text-lg font-bold tracking-tight sm:text-xl">
              {PROFILE.name}
            </p>

            <h1 className="gradient-heading mt-4 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight">
              {PROFILE.headline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E2E8F0] sm:text-lg">
              {PROFILE.intro}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="btn-ember-gradient inline-flex min-h-[46px] items-center gap-2 rounded-md px-5 py-2.5 text-[15px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D111A]"
              >
                View Projects
                <ArrowDownRight className="h-4 w-4" />
              </a>

              {HAS_RESUME_PDF ? (
                <a
                  href={PROFILE.links.resumePdf}
                  download="Sumit_Kumar_Resume.pdf"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[#3B4B6B] bg-[#182032]/80 px-5 py-2.5 text-[15px] font-medium text-[#F1F5F9] transition-colors duration-150 hover:border-[#7DD3FC] hover:text-[#7DD3FC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              ) : (
                <a
                  href="#contact"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[#3B4B6B] bg-[#182032]/80 px-5 py-2.5 text-[15px] font-medium text-[#F1F5F9] transition-colors duration-150 hover:border-[#7DD3FC] hover:text-[#7DD3FC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                >
                  <Mail className="h-4 w-4" />
                  Contact Me
                </a>
              )}
            </div>

            {/* Mobile Galton board placed below the buttons with fewer dots */}
            <div className="print-hide mt-10 h-[210px] w-full lg:hidden">
              <GaltonBoard variant="mobile" />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative bg-[#121826]/92 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12 md:items-start">
            <div className="heading-ambient-glow md:col-span-4">
              <p className="relative z-10 text-sm font-semibold text-[#FBBF24]">01. About</p>
              <h2 className="gradient-heading relative z-10 mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                Where Statistics Meets Computing
              </h2>
            </div>
            <div className="md:col-span-8 flex flex-col justify-between gap-10 sm:flex-row sm:items-start">
              <div className="flex-1 min-w-0">
                <p className="max-w-xl text-base leading-relaxed text-[#E2E8F0] sm:text-lg">
                  {PROFILE.about}
                </p>
                <OpenBookCandle />
              </div>

              <div className="rich-card w-56 shrink-0 self-start overflow-hidden rounded-2xl p-1.5 sm:w-60">
                <div className="relative z-10 overflow-hidden rounded-xl bg-[#0F1624]">
                  <img
                    src={PROFILE.photo}
                    alt={`Portrait of ${PROFILE.name}`}
                    className="block aspect-square w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
