import { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ResumeSection } from './components/ResumeSection';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { PROFILE } from './data/portfolioData';

export default function App() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);

  const handleOpenProject = (projectId: string) => {
    setSelectedProjectId(projectId);
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenBlog = (blogId: string) => {
    setSelectedBlogId(blogId);
    const el = document.getElementById('blog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F4F4F6]">
      <Navbar />

      <main>
        <HeroSection />
        <ProjectsSection
          selectedProjectId={selectedProjectId}
          onSelectProject={setSelectedProjectId}
        />
        <SkillsSection
          onOpenProject={handleOpenProject}
          onOpenBlog={handleOpenBlog}
        />
        <ResumeSection />
        <BlogSection
          selectedBlogId={selectedBlogId}
          onSelectBlog={setSelectedBlogId}
          onOpenProject={handleOpenProject}
        />
        <ContactSection />
      </main>

      <footer className="border-t border-[#232730] bg-[#08090B] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 text-xs text-[#787F8E] sm:flex-row sm:items-center lg:px-8">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.affiliation}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#F4F4F6]"
            >
              GitHub
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#F4F4F6]"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.links.resumePdf}
              download="Sumit_Kumar_Resume.pdf"
              className="transition-colors hover:text-[#F4F4F6]"
            >
              Resume PDF
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#F2B705]"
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
