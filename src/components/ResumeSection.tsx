import { useEffect, useState } from 'react';
import { Award, Download, Eye, GraduationCap, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
} from '../data/portfolioData';

type ResumeTab = 'all' | 'experience' | 'education' | 'certifications';

export function ResumeSection() {
  const [tab, setTab] = useState<ResumeTab>('all');
  const [showPdfModal, setShowPdfModal] = useState(false);

  useEffect(() => {
    if (!showPdfModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowPdfModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showPdfModal]);

  const showExp = tab === 'all' || tab === 'experience';
  const showEdu = tab === 'all' || tab === 'education';
  const showCert = tab === 'all' || tab === 'certifications';

  return (
    <section id="resume" className="border-b border-[#232730] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[#F2B705]">03. Curriculum Vitae</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
              Experience, Education &amp; Credentials
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A7B4] sm:text-base">
              Full timeline adapted directly from my LinkedIn resume PDF — preview the original
              document inline or download a copy.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowPdfModal(true)}
              className="inline-flex items-center gap-2 rounded-md border border-[#2D3340] bg-[#101216] px-4 py-2.5 text-xs font-medium text-[#F4F4F6] transition-colors hover:border-[#F2B705] hover:text-[#F2B705] whitespace-nowrap"
            >
              <Eye className="h-3.5 w-3.5" />
              Preview Original PDF
            </button>
            <a
              href={PROFILE.links.resumePdf}
              download="Sumit_Kumar_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-md bg-[#F2B705] px-4 py-2.5 text-xs font-semibold text-[#08090B] transition-colors hover:bg-[#FFD042] whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
          </div>
        </div>

        {/* Clean view switcher */}
        <div
          role="tablist"
          aria-label="Filter resume sections"
          className="mt-8 flex flex-wrap items-center gap-1 rounded-lg border border-[#232730] bg-[#101216] p-1 w-fit"
        >
          {(
            [
              { id: 'all', label: 'Full CV' },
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
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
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
          {/* Experience */}
          {showExp && (
            <div>
              <h3 className="border-b border-[#232730] pb-3 font-display text-lg font-semibold text-[#F4F4F6]">
                Experience
              </h3>
              <div className="divide-y divide-[#232730]">
                {EXPERIENCE.map((exp) => (
                  <article
                    key={exp.id}
                    className="grid gap-6 py-8 md:grid-cols-12"
                  >
                    <div className="md:col-span-4">
                      <p className="font-mono text-xs text-[#F2B705] tabular-nums">
                        {exp.period}
                      </p>
                      <p className="mt-1 text-xs text-[#787F8E]">
                        {exp.duration}
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        {exp.location}
                      </p>
                      {exp.supervisor && (
                        <p className="mt-3 text-xs text-[#A1A7B4]">
                          Supervisor: <span className="text-[#F4F4F6]">{exp.supervisor}</span>
                        </p>
                      )}
                    </div>

                    <div className="md:col-span-8">
                      <h4 className="font-display text-xl font-semibold text-[#F4F4F6]">
                        {exp.role}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-[#A1A7B4]">
                        {exp.organization}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#D0D5DE]">
                        {exp.summary}
                      </p>

                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#A1A7B4]">
                        {exp.bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 rounded-full bg-[#596173] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {exp.tools && (
                        <p className="mt-5 font-mono text-xs text-[#787F8E]">
                          Tools: {exp.tools.join(' · ')}
                        </p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Education + Certifications split */}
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
                          {edu.institution}
                        </h4>
                        <p className="mt-1 text-sm text-[#A1A7B4]">
                          {edu.degree}, {edu.field}
                        </p>
                        {edu.location && (
                          <p className="mt-1 text-xs text-[#787F8E]">{edu.location}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {showCert && (
                <div className={showEdu && showCert ? 'lg:col-span-6' : ''}>
                  <h3 className="flex items-center gap-2 border-b border-[#232730] pb-3 font-display text-lg font-semibold text-[#F4F4F6]">
                    <Award className="h-4 w-4 text-[#F2B705]" />
                    Certifications &amp; Simulations
                  </h3>
                  <div className="divide-y divide-[#232730]">
                    {CERTIFICATIONS.map((cert) => (
                      <div key={cert.id} className="py-5">
                        <h4 className="font-display text-base font-semibold text-[#F4F4F6]">
                          {cert.title}
                        </h4>
                        <p className="mt-1 text-xs text-[#787F8E]">
                          {cert.issuer}
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          {cert.focus}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Original PDF Viewer Modal */}
      {showPdfModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050608]/88 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setShowPdfModal(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdf-viewer-title"
        >
          <div
            className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[#2B303B] bg-[#101216]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#232730] px-6 py-4">
              <div>
                <h3 id="pdf-viewer-title" className="font-display text-base font-semibold text-[#F4F4F6]">
                  Sumit Kumar — Original LinkedIn Resume PDF
                </h3>
                <p className="text-xs text-[#787F8E]">2 pages · Profile_7b9c554a.pdf</p>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={PROFILE.links.resumePdf}
                  download="Sumit_Kumar_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#F2B705] px-3.5 py-2 text-xs font-semibold text-[#08090B] transition-colors hover:bg-[#FFD042] whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setShowPdfModal(false)}
                  aria-label="Close resume PDF viewer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#232730] text-[#A1A7B4] transition-colors hover:bg-[#16191F] hover:text-[#F4F4F6]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-[#181B22]">
              <iframe
                src={PROFILE.links.resumePdf}
                title="Sumit Kumar Resume PDF"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
