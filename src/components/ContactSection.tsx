import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { BLOG_POSTS } from '../data/blogPosts';
import { ScrollReveal, SectionHeadingRule } from './AtmosphereEffects';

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
    <section id="contact" className="relative bg-[#0D111A]/90 py-20 lg:py-24">
      <ScrollReveal className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="heading-ambient-glow lg:col-span-5">
            <p className="relative z-10 text-sm font-semibold text-[#FBBF24]">
              {sectionNumber}. Contact
            </p>
            <h2 className="gradient-heading relative z-10 mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Get in Touch
            </h2>
            <div className="relative z-10">
              <SectionHeadingRule />
            </div>
            <p className="relative z-10 mt-4 flex items-center gap-2 text-base text-[#CBD5E1]">
              <MapPin className="h-4 w-4 text-[#7DD3FC] shrink-0" />
              {PROFILE.location}
            </p>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div className="rich-card flex flex-col gap-4 rounded-xl p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative z-10 min-w-0">
                <p className="flex items-center gap-1.5 text-sm font-medium text-[#7DD3FC]">
                  <Mail className="h-4 w-4" />
                  Email
                </p>
                <a
                  href={`mailto:${PROFILE.links.email}`}
                  className="mt-1.5 block font-mono text-base text-[#F8FAFC] break-all transition-colors hover:text-[#FBBF24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] rounded-sm"
                >
                  {PROFILE.links.email}
                </a>
              </div>

              <div className="relative z-10 flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-[#3B4B6B] bg-[#121B2E]/90 px-4 text-sm font-medium text-[#E2E8F0] transition-colors hover:border-[#7DD3FC] hover:text-[#7DD3FC] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-[#FBBF24]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${PROFILE.links.email}`}
                  className="btn-ember-gradient inline-flex min-h-[42px] items-center gap-1.5 rounded-md px-4 text-sm font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
                >
                  <Mail className="h-4 w-4" />
                  Send Email
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rich-card group flex min-h-[60px] items-center justify-between gap-3 rounded-xl px-5 py-4 text-base font-medium text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
              >
                <span className="relative z-10 inline-flex items-center gap-2.5 transition-colors group-hover:text-[#FBBF24]">
                  <Github className="h-5 w-5 shrink-0" />
                  GitHub
                </span>
                <ArrowUpRight className="relative z-10 h-4 w-4 text-[#CBD5E1] transition-colors group-hover:text-[#FBBF24]" />
              </a>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rich-card group flex min-h-[60px] items-center justify-between gap-3 rounded-xl px-5 py-4 text-base font-medium text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
              >
                <span className="relative z-10 inline-flex items-center gap-2.5 transition-colors group-hover:text-[#7DD3FC]">
                  <Linkedin className="h-5 w-5 shrink-0" />
                  LinkedIn
                </span>
                <ArrowUpRight className="relative z-10 h-4 w-4 text-[#CBD5E1] transition-colors group-hover:text-[#7DD3FC]" />
              </a>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
