import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { BLOG_POSTS } from '../data/blogPosts';
import { SectionHeadingRule } from './AtmosphereEffects';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const sectionNumber = BLOG_POSTS.length > 0 ? '06' : '05';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#F2B705]">{sectionNumber}. Contact</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
              Get in Touch
            </h2>
            <SectionHeadingRule />
            <p className="mt-4 flex items-center gap-2 text-sm text-[#A1A7B4]">
              <MapPin className="h-4 w-4 text-[#F2B705] shrink-0" />
              {PROFILE.location}
            </p>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-col gap-4 rounded-xl border border-[#232730] bg-[#101216] p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 text-xs text-[#949BA9]">
                  <Mail className="h-3.5 w-3.5" />
                  Email
                </p>
                <a
                  href={`mailto:${PROFILE.links.email}`}
                  className="mt-1.5 block font-mono text-sm text-[#F4F4F6] break-all transition-colors hover:text-[#F2B705] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] rounded-sm"
                >
                  {PROFILE.links.email}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#2D3340] px-3.5 text-xs font-medium text-[#D0D5DE] transition-colors hover:border-[#F2B705] hover:text-[#F2B705] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#F2B705]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${PROFILE.links.email}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#F2B705] px-4 text-xs font-semibold text-[#08090B] transition-colors hover:bg-[#FFD042] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Send Email
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[56px] items-center justify-between gap-3 rounded-xl border border-[#232730] bg-[#101216] px-5 py-4 text-sm font-medium text-[#F4F4F6] transition-colors hover:border-[#F2B705] hover:text-[#F2B705] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Github className="h-4 w-4 shrink-0" />
                  GitHub
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#949BA9] transition-colors group-hover:text-[#F2B705]" />
              </a>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[56px] items-center justify-between gap-3 rounded-xl border border-[#232730] bg-[#101216] px-5 py-4 text-sm font-medium text-[#F4F4F6] transition-colors hover:border-[#F2B705] hover:text-[#F2B705] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Linkedin className="h-4 w-4 shrink-0" />
                  LinkedIn
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#949BA9] transition-colors group-hover:text-[#F2B705]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
