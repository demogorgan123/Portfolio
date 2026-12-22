import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ResumeSection } from './components/ResumeSection';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import {
  DragonEmberBurst,
  FooterSnow,
  TimeRingsBackground,
} from './components/AtmosphereEffects';
import { HAS_RESUME_PDF, PROFILE } from './data/portfolioData';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#08090B] text-[#F4F4F6]">
      <TimeRingsBackground />
      <DragonEmberBurst />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#F2B705] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#08090B]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="relative z-10">
        <HeroSection />
        <ProjectsSection />
        <SkillsSection />
        <ResumeSection />
        <BlogSection />
        <ContactSection />
      </main>

      <footer className="relative z-10 overflow-hidden border-t border-[#232730] bg-[#08090B] py-8">
        <FooterSnow />
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-[#949BA9] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.affiliation}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F4F4F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] rounded-sm"
            >
              GitHub
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F4F4F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] rounded-sm"
            >
              LinkedIn
            </a>
            {HAS_RESUME_PDF && (
              <a
                href={PROFILE.links.resumePdf}
                download="Sumit_Kumar_Resume.pdf"
                className="transition-colors hover:text-[#F4F4F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] rounded-sm"
              >
                Download Resume
              </a>
            )}
            <a
              href="#top"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#F2B705] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] rounded-sm"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
