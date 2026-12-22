import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { HAS_RESUME_PDF, PROFILE } from '../data/portfolioData';
import { BLOG_POSTS } from '../data/blogPosts';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Resume', href: '#resume' },
  ...(BLOG_POSTS.length > 0 ? [{ label: 'Blog', href: '#blog' }] : []),
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#2A354D] bg-[#0D111A]/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="name-molten-sweep font-display text-xl font-bold tracking-tight whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: Concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium text-[#CBD5E1] transition-colors duration-150 hover:text-[#FBBF24] whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          {HAS_RESUME_PDF ? (
            <a
              href={PROFILE.links.resumePdf}
              download="Sumit_Kumar_Resume.pdf"
              className="btn-ember-gradient hidden sm:inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D111A]"
            >
              Download Resume
            </a>
          ) : (
            <a
              href="#contact"
              className="btn-ember-gradient hidden sm:inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D111A]"
            >
              Contact Me
            </a>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#2A354D] text-[#F1F5F9] transition-colors hover:bg-[#182032] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#2A354D] bg-[#121826] px-4 py-4 sm:px-6 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex h-11 items-center rounded-md px-2 text-base font-medium text-[#CBD5E1] transition-colors hover:bg-[#182032] hover:text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
              >
                {link.label}
              </a>
            ))}
            {HAS_RESUME_PDF ? (
              <a
                href={PROFILE.links.resumePdf}
                download="Sumit_Kumar_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="btn-ember-gradient mt-2 inline-flex h-11 items-center justify-center rounded-md px-4 text-sm font-semibold"
              >
                Download Resume
              </a>
            ) : (
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="btn-ember-gradient mt-2 inline-flex h-11 items-center justify-center rounded-md px-4 text-sm font-semibold"
              >
                Contact Me
              </a>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
