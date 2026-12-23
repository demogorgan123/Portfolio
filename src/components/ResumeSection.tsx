import { Award, Download, GraduationCap, Users } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  HAS_RESUME_PDF,
  PROFILE,
  VOLUNTEERING,
  type SgpaPoint,
} from '../data/portfolioData';

function SgpaChart({ data, cgpa }: { data: SgpaPoint[]; cgpa: number }) {
  const width = 460;
  const height = 200;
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
    <figure className="rich-card mt-6 rounded-xl p-4 sm:p-5">
      <div className="relative z-10 mb-2 flex flex-wrap items-center justify-between gap-2">
        <figcaption className="text-sm font-semibold text-[#F8FAFC]">
          Semester-wise SGPA
        </figcaption>
        <span className="font-mono text-[13px] text-[#7DD3FC] tabular-nums">
          Dashed line: CGPA {cgpa.toFixed(2)}
        </span>
      </div>

      <div className="relative z-10 rounded-lg bg-[#0F1624] p-1">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="block h-auto max-h-[200px] w-full"
          role="img"
          aria-label={srSummary}
        >
          <defs>
            <linearGradient id="sgpaStrokeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="55%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
          </defs>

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
                  stroke={tick === 0 ? '#3B4B6B' : '#1E293B'}
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  fill="#CBD5E1"
                  fontSize="11"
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
            stroke="#3B4B6B"
            strokeWidth="1"
          />

          {/* Dashed horizontal CGPA reference line */}
          <line
            x1={padLeft}
            x2={width - padRight}
            y1={cgpaY}
            y2={cgpaY}
            stroke="#7DD3FC"
            strokeWidth="1.25"
            strokeDasharray="4 4"
            strokeOpacity="0.85"
          />

          {/* Static SGPA connecting line */}
          <path
            d={linePath}
            fill="none"
            stroke="url(#sgpaStrokeGrad)"
            strokeWidth="2.6"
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
                  r="4.8"
                  fill="#0F1624"
                  stroke="#FBBF24"
                  strokeWidth="2.2"
                />
                <text
                  x={p.x}
                  y={labelY}
                  textAnchor="middle"
                  fill="#F8FAFC"
                  fontSize="11.5"
                  fontWeight="600"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {p.value.toFixed(2)}
                </text>
                <text
                  x={p.x}
                  y={padTop + plotH + 20}
                  textAnchor="middle"
                  fill="#CBD5E1"
                  fontSize="11.5"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {p.semester}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <p className="sr-only">{srSummary}</p>
    </figure>
  );
}

export function ResumeSection() {
  return (
    <section id="resume" className="relative bg-[#0D111A]/90 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="heading-ambient-glow">
            <p className="relative z-10 text-sm font-semibold text-[#FBBF24]">04. Resume</p>
            <h2 className="gradient-heading relative z-10 mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Experience, Education &amp; Certifications
            </h2>
          </div>

          {HAS_RESUME_PDF && (
            <a
              href={PROFILE.links.resumePdf}
              download="Sumit_Kumar_Resume.pdf"
              className="btn-ember-gradient inline-flex min-h-[44px] items-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 self-start md:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          )}
        </div>

        <div className="mt-14 space-y-16">
          <div>
            <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
              Experience
            </h3>
            <div className="mt-6 space-y-5">
              {EXPERIENCE.map((exp) => (
                <article key={exp.id} className="rich-card grid gap-4 rounded-xl p-6 sm:p-7 md:grid-cols-12 md:gap-6">
                  <div className="relative z-10 md:col-span-4">
                    <p className="font-mono text-sm font-medium text-[#FBBF24] tabular-nums">
                      {exp.period}
                    </p>
                  </div>
                  <div className="relative z-10 md:col-span-8">
                    <h4 className="font-display text-xl font-semibold text-[#F8FAFC]">
                      {exp.role}
                    </h4>
                    <p className="mt-1 text-base font-medium text-[#7DD3FC]">
                      {exp.organization}
                    </p>
                    <p className="mt-3 text-base leading-relaxed text-[#E2E8F0]">
                      {exp.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-[#F8FAFC]">
                <GraduationCap className="h-5 w-5 text-[#FBBF24]" />
                Education
              </h3>
              <div className="mt-6 space-y-10">
                {EDUCATION.map((edu) => (
                  <div key={edu.id}>
                    <p className="font-mono text-sm font-medium text-[#FBBF24] tabular-nums">
                      {edu.period}
                    </p>
                    <h4 className="mt-1.5 font-display text-xl font-semibold text-[#F8FAFC]">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-base text-[#CBD5E1]">{edu.institution}</p>
                    {edu.cgpa && (
                      <p className="mt-2 font-mono text-sm font-semibold text-[#FDE68A] tabular-nums">
                        {edu.cgpa}
                      </p>
                    )}
                    {edu.sgpaSeries && edu.cgpaValue !== undefined && (
                      <SgpaChart data={edu.sgpaSeries} cgpa={edu.cgpaValue} />
                    )}
                    {edu.coursework && edu.coursework.length > 0 && (
                      <div className="mt-6">
                        <p className="text-sm font-medium text-[#7DD3FC]">
                          Relevant coursework
                        </p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {edu.coursework.map((course) => (
                            <li
                              key={course}
                              className="rounded-md bg-[#162033] px-3 py-1.5 text-[13px] font-medium text-[#E2E8F0]"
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

            <div className="lg:col-span-5">
              <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-[#F8FAFC]">
                <Award className="h-5 w-5 text-[#F97316]" />
                Certifications
              </h3>
              <div className="mt-6 space-y-4">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.id} className="rich-card rounded-xl p-5">
                    <h4 className="relative z-10 font-display text-base font-semibold leading-snug text-[#F8FAFC]">
                      {cert.title}
                    </h4>
                  </div>
                ))}
              </div>

              <h3 className="mt-12 flex items-center gap-2 font-display text-xl font-semibold text-[#F8FAFC]">
                <Users className="h-5 w-5 text-[#7DD3FC]" />
                Volunteering
              </h3>
              <div className="mt-6 space-y-4">
                {VOLUNTEERING.map((item) => (
                  <div key={item.id} className="rich-card rounded-xl p-5">
                    <h4 className="relative z-10 font-display text-base font-semibold leading-snug text-[#F8FAFC]">
                      {item.title}
                    </h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
