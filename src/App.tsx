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
    <div className="relative min-h-screen bg-[#0D111A] text-[#F1F5F9]">
      <TimeRingsBackground />
      <DragonEmberBurst />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#FBBF24] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0B0F17]"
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

      <footer className="relative z-10 overflow-hidden border-t border-[#2A354D] bg-[#121826] py-9">
        <FooterSnow />
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-sm text-[#CBD5E1] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.affiliation}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#FBBF24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] rounded-sm"
            >
              GitHub
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#7DD3FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] rounded-sm"
            >
              LinkedIn
            </a>
            {HAS_RESUME_PDF && (
              <a
                href={PROFILE.links.resumePdf}
                download="Sumit_Kumar_Resume.pdf"
                className="transition-colors hover:text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] rounded-sm"
              >
                Download Resume
              </a>
            )}
            <a
              href="#top"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#FBBF24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] rounded-sm"
            >
              Back to top
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
