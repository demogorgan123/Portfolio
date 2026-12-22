import { useState } from 'react';
import { Award, Download, GraduationCap } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  HAS_RESUME_PDF,
  PROFILE,
  type SgpaPoint,
} from '../data/portfolioData';
import { SectionHeadingRule } from './AtmosphereEffects';

function SgpaChart({ data, cgpa }: { data: SgpaPoint[]; cgpa: number }) {
  const width = 460;
  const height = 196;
  const padLeft = 36;
  const padRight = 24;
  const padTop = 22;
  const padBottom = 34;

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const xFor = (idx: number) => {
    if (data.length <= 1) return padLeft + plotW / 2;
    return padLeft + 26 + (idx / (data.length - 1)) * (plotW - 52);
  };

  // Strict 0 to 10 y-axis so differences are not exaggerated
  const yFor = (val: number) => padTop + (1 - val / 10) * plotH;

  const points = data.map((d, i) => ({
    ...d,
    x: xFor(i),
    y: yFor(d.value),
  }));

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  const cgpaY = yFor(cgpa);
  const ticks = [0, 2, 4, 6, 8, 10];
  const srSummary = `Semester-wise SGPA on a 0 to 10 scale: ${data
    .map((d) => `${d.semester} ${d.value.toFixed(2)}`)
    .join(', ')}. Cumulative CGPA is ${cgpa.toFixed(2)}.`;

  return (
    <figure className="mt-4 rounded-lg border border-[#232730] bg-[#101216] p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <figcaption className="text-xs font-medium text-[#F4F4F6]">
          Semester-wise SGPA
        </figcaption>
        <span className="font-mono text-[11px] text-[#949BA9] tabular-nums">
          Dashed line: CGPA {cgpa.toFixed(2)}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="block h-auto max-h-[200px] w-full"
        role="img"
        aria-label={srSummary}
      >
        <title>Semester-wise SGPA line chart</title>
        <desc>{srSummary}</desc>

        {/* Horizontal gridlines & y-axis labels (0–10) */}
        {ticks.map((tick) => {
          const y = yFor(tick);
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                x2={width - padRight}
                y1={y}
                y2={y}
                stroke={tick === 0 ? '#323846' : '#1D222B'}
                strokeWidth="1"
              />
              <text
                x={padLeft - 8}
                y={y + 3.5}
                textAnchor="end"
                fill="#949BA9"
                fontSize="10.5"
                fontFamily="IBM Plex Mono, monospace"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {/* Y-axis spine */}
        <line
          x1={padLeft}
          x2={padLeft}
          y1={padTop}
          y2={padTop + plotH}
          stroke="#323846"
          strokeWidth="1"
        />

        {/* Dashed horizontal CGPA reference line */}
        <line
          x1={padLeft}
          x2={width - padRight}
          y1={cgpaY}
          y2={cgpaY}
          stroke="#A1A7B4"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          strokeOpacity="0.85"
        />

        {/* SGPA connecting line */}
        <path
          d={linePath}
          fill="none"
          stroke="#F2B705"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data points & clean non-overlapping value labels */}
        {points.map((p) => {
          const placeAbove = p.value >= cgpa + 0.15;
          const labelY = placeAbove ? p.y - 10 : p.y + 18;
          return (
            <g key={p.semester}>
              <circle
                cx={p.x}
                cy={p.y}
                r="4.5"
                fill="#08090B"
                stroke="#F2B705"
                strokeWidth="2"
              />
              <text
                x={p.x}
                y={labelY}
                textAnchor="middle"
                fill="#F4F4F6"
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
              >
                {p.value.toFixed(2)}
              </text>
              <text
                x={p.x}
                y={padTop + plotH + 20}
                textAnchor="middle"
                fill="#949BA9"
                fontSize="11"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {p.semester}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="sr-only">{srSummary}</p>
    </figure>
  );
}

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
                        {edu.cgpa && (
                          <p className="mt-2 font-mono text-xs text-[#D0D5DE] tabular-nums">
                            {edu.cgpa}
                          </p>
                        )}
                        {edu.sgpaSeries && edu.cgpaValue !== undefined && (
                          <SgpaChart data={edu.sgpaSeries} cgpa={edu.cgpaValue} />
                        )}
                        {edu.coursework && edu.coursework.length > 0 && (
                          <div className="mt-4">
                            <p className="text-xs font-medium text-[#949BA9]">
                              Relevant coursework
                            </p>
                            <ul className="mt-2 flex flex-wrap gap-2">
                              {edu.coursework.map((course) => (
                                <li
                                  key={course}
                                  className="rounded-md border border-[#232730] bg-[#101216] px-2.5 py-1 text-xs text-[#D0D5DE]"
                                >
                                  {course}
                                </li>
                              ))}
                            </ul>
                          </div>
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
