import { useState } from 'react';
import { Award, Download, GraduationCap } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  HAS_RESUME_PDF,
  PROFILE,
} from '../data/portfolioData';
import { SectionHeadingRule } from './AtmosphereEffects';

type ResumeTab = 'all' | 'experience' | 'education' | 'certifications';

export function ResumeSection() {
  const [tab, setTab] = useState<ResumeTab>('all');

  const showExp = tab === 'all' || tab === 'experience';
  const showEdu = tab === 'all' || tab === 'education';
  const showCert = tab === 'all' || tab === 'certifications';

  return (
    <section id="resume" className="border-b border-[#232730] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[#F2B705]">04. Resume</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
              Experience, Education &amp; Certifications
            </h2>
            <SectionHeadingRule />
          </div>

          {HAS_RESUME_PDF && (
            <a
              href={PROFILE.links.resumePdf}
              download="Sumit_Kumar_Resume.pdf"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#F2B705] px-4 py-2.5 text-xs font-semibold text-[#08090B] transition-colors hover:bg-[#FFD042] whitespace-nowrap shrink-0 self-start md:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
            >
              <Download className="h-3.5 w-3.5" />
              Download Resume
            </a>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Filter resume sections"
          className="mt-8 flex flex-wrap items-center gap-1 rounded-lg border border-[#232730] bg-[#101216] p-1 w-fit max-w-full"
        >
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'experience', label: 'Experience' },
              { id: 'education', label: 'Education' },
              { id: 'certifications', label: 'Certifications' },
            ] as const
          ).map((item) => {
            const isActive = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setTab(item.id)}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                  isActive
                    ? 'bg-[#1C2029] text-[#F2B705]'
                    : 'text-[#A1A7B4] hover:text-[#F4F4F6]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 space-y-12">
          {showExp && (
            <div>
              <h3 className="border-b border-[#232730] pb-3 font-display text-lg font-semibold text-[#F4F4F6]">
                Experience
              </h3>
              <div className="divide-y divide-[#232730]">
                {EXPERIENCE.map((exp) => (
                  <article key={exp.id} className="grid gap-4 py-7 md:grid-cols-12 md:gap-6">
                    <div className="md:col-span-4">
                      <p className="font-mono text-xs text-[#F2B705] tabular-nums">
                        {exp.period}
                      </p>
                    </div>
                    <div className="md:col-span-8">
                      <h4 className="font-display text-xl font-semibold text-[#F4F4F6]">
                        {exp.role}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-[#A1A7B4]">
                        {exp.organization}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#D0D5DE]">
                        {exp.detail}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {(showEdu || showCert) && (
            <div
              className={`grid gap-12 ${
                showEdu && showCert ? 'lg:grid-cols-12' : 'grid-cols-1'
              }`}
            >
              {showEdu && (
                <div className={showEdu && showCert ? 'lg:col-span-6' : ''}>
                  <h3 className="flex items-center gap-2 border-b border-[#232730] pb-3 font-display text-lg font-semibold text-[#F4F4F6]">
                    <GraduationCap className="h-4 w-4 text-[#F2B705]" />
                    Education
                  </h3>
                  <div className="divide-y divide-[#232730]">
                    {EDUCATION.map((edu) => (
                      <div key={edu.id} className="py-6">
                        <p className="font-mono text-xs text-[#F2B705] tabular-nums">
                          {edu.period}
                        </p>
                        <h4 className="mt-1.5 font-display text-lg font-semibold text-[#F4F4F6]">
                          {edu.degree}
                        </h4>
                        <p className="mt-1 text-sm text-[#A1A7B4]">{edu.institution}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {showCert && (
                <div className={showEdu && showCert ? 'lg:col-span-6' : ''}>
                  <h3 className="flex items-center gap-2 border-b border-[#232730] pb-3 font-display text-lg font-semibold text-[#F4F4F6]">
                    <Award className="h-4 w-4 text-[#F2B705]" />
                    Certifications
                  </h3>
                  <div className="divide-y divide-[#232730]">
                    {CERTIFICATIONS.map((cert) => (
                      <div key={cert.id} className="py-5">
                        <h4 className="font-display text-base font-semibold text-[#F4F4F6]">
                          {cert.title}
                        </h4>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
