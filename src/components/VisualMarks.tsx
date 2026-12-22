import { useMemo, useState } from 'react';
import type { ProjectItem } from '../data/portfolioData';

type CurveMode = 'normal' | 'skewed' | 'survival';

const CURVE_META: Record<
  CurveMode,
  { label: string; title: string; formula: string; note: string }
> = {
  normal: {
    label: 'Symmetric',
    title: 'Gaussian Reference Curve',
    formula: 'f(x) = (1 / σ√2π) · e^(−(x−μ)² / 2σ²)',
    note: 'Baseline symmetric density where mean and median coincide.',
  },
  skewed: {
    label: 'Skewed',
    title: 'Right-Skewed Cohort Density',
    formula: 'f(x) ∝ (1 / xσ) · e^(−(ln x − μ)² / 2σ²)',
    note: 'Illustrative long-tail shape often encountered in survival duration data.',
  },
  survival: {
    label: 'Survival',
    title: 'Monotonic Survival Function',
    formula: 'S(t) = P(T > t) = exp(−(t / λ)^k)',
    note: 'Illustrative decay curve showing probability of event-free follow-up.',
  },
};

function buildCurvePath(mode: CurveMode, width: number, height: number, padX: number, padY: number) {
  const samples = 90;
  const usableW = width - padX * 2;
  const usableH = height - padY * 2;

  const pts: Array<{ x: number; y: number }> = [];
  let maxVal = 0;

  const rawValues: number[] = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    let val = 0;
    if (mode === 'normal') {
      const z = (t - 0.5) * 6.4;
      val = Math.exp(-0.5 * z * z);
    } else if (mode === 'skewed') {
      const x = 0.08 + t * 5.2;
      const sigma = 0.68;
      const mu = 0.15;
      val = (1 / (x * sigma)) * Math.exp(-Math.pow(Math.log(x) - mu, 2) / (2 * sigma * sigma));
    } else {
      val = Math.exp(-Math.pow(t * 2.15, 1.35));
    }
    rawValues.push(val);
    if (val > maxVal) maxVal = val;
  }

  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const x = padX + t * usableW;
    const normY = rawValues[i] / (maxVal || 1);
    const y = padY + (1 - normY * 0.92) * usableH;
    pts.push({ x, y });
  }

  const linePath = pts
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const baseY = padY + usableH;
  const areaPath = `${linePath} L ${pts[pts.length - 1].x.toFixed(1)} ${baseY.toFixed(1)} L ${pts[0].x.toFixed(1)} ${baseY.toFixed(1)} Z`;

  return { linePath, areaPath, pts, baseY };
}

export function HeroStatisticalCanvas() {
  const [mode, setMode] = useState<CurveMode>('skewed');
  const width = 560;
  const height = 310;
  const padX = 36;
  const padY = 28;

  const active = useMemo(() => buildCurvePath(mode, width, height, padX, padY), [mode]);
  const normalRef = useMemo(() => buildCurvePath('normal', width, height, padX, padY), []);
  const skewedRef = useMemo(() => buildCurvePath('skewed', width, height, padX, padY), []);

  const meta = CURVE_META[mode];

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-[#232730] bg-[#101216] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#949BA9]">Interactive Curve Study</p>
          <h2 className="mt-1 font-display text-lg font-semibold text-[#F4F4F6]">{meta.title}</h2>
        </div>

        <div
          role="tablist"
          aria-label="Statistical curve view"
          className="flex flex-wrap items-center gap-1 rounded-lg border border-[#232730] bg-[#08090B] p-1"
        >
          {(['normal', 'skewed', 'survival'] as CurveMode[]).map((item) => {
            const isActive = mode === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setMode(item)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                  isActive
                    ? 'bg-[#16191F] text-[#F2B705]'
                    : 'text-[#949BA9] hover:text-[#F4F4F6]'
                }`}
              >
                {CURVE_META[item].label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="my-5 overflow-hidden rounded-lg border border-[#232730]/80 bg-[#08090B]">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="block h-auto w-full"
          role="img"
          aria-label={`${meta.title} mathematical visualization`}
        >
          <defs>
            <linearGradient id="accentAreaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F2B705" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#F2B705" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {[0.25, 0.5, 0.75, 1].map((frac) => {
            const y = padY + frac * (height - padY * 2);
            return (
              <line
                key={`h-${frac}`}
                x1={padX}
                x2={width - padX}
                y1={y}
                y2={y}
                stroke="#1A1E26"
                strokeWidth="1"
              />
            );
          })}
          {[0, 0.2, 0.4, 0.6, 0.8, 1].map((frac) => {
            const x = padX + frac * (width - padX * 2);
            return (
              <line
                key={`v-${frac}`}
                x1={x}
                x2={x}
                y1={padY}
                y2={height - padY}
                stroke="#14171D"
                strokeWidth="1"
              />
            );
          })}

          <line
            x1={padX}
            x2={width - padX}
            y1={active.baseY}
            y2={active.baseY}
            stroke="#2E3440"
            strokeWidth="1.25"
          />
          <line
            x1={padX}
            x2={padX}
            y1={padY}
            y2={active.baseY}
            stroke="#2E3440"
            strokeWidth="1.25"
          />

          {mode !== 'normal' && (
            <path
              d={normalRef.linePath}
              fill="none"
              stroke="#343B48"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
          )}
          {mode === 'normal' && (
            <path
              d={skewedRef.linePath}
              fill="none"
              stroke="#343B48"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
          )}

          <path d={active.areaPath} fill="url(#accentAreaFill)" />
          <path
            d={active.linePath}
            fill="none"
            stroke="#F2B705"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {mode === 'normal' && (
            <g>
              <line
                x1={width / 2}
                x2={width / 2}
                y1={padY + 12}
                y2={active.baseY}
                stroke="#F2B705"
                strokeOpacity="0.45"
                strokeDasharray="3 3"
              />
              <text
                x={width / 2}
                y={active.baseY + 18}
                fill="#A1A7B4"
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
                textAnchor="middle"
              >
                μ = median
              </text>
            </g>
          )}
          {mode === 'skewed' && (
            <g>
              <line
                x1={padX + 108}
                x2={padX + 108}
                y1={padY + 16}
                y2={active.baseY}
                stroke="#F2B705"
                strokeOpacity="0.45"
                strokeDasharray="3 3"
              />
              <text
                x={padX + 108}
                y={active.baseY + 18}
                fill="#A1A7B4"
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
                textAnchor="middle"
              >
                median
              </text>
              <line
                x1={padX + 178}
                x2={padX + 178}
                y1={padY + 62}
                y2={active.baseY}
                stroke="#6C7485"
                strokeDasharray="3 3"
              />
              <text
                x={padX + 178}
                y={active.baseY + 18}
                fill="#949BA9"
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
                textAnchor="middle"
              >
                mean
              </text>
            </g>
          )}
          {mode === 'survival' && (
            <g>
              <text
                x={padX + 12}
                y={padY + 16}
                fill="#A1A7B4"
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
              >
                S(0) = 1.0
              </text>
              <text
                x={width - padX}
                y={active.baseY + 18}
                fill="#A1A7B4"
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
                textAnchor="end"
              >
                time →
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="space-y-1.5 border-t border-[#232730] pt-4">
        <p className="font-mono text-xs text-[#F2B705] tabular-nums break-words">{meta.formula}</p>
        <p className="text-xs leading-relaxed text-[#A1A7B4]">{meta.note}</p>
      </div>
    </div>
  );
}

export function ProjectVisual({ type }: { type: ProjectItem['visualType'] }) {
  if (type === 'seer-trends') {
    return (
      <svg
        viewBox="0 0 640 200"
        className="block h-full w-full"
        role="img"
        aria-label="Schematic multi-line cohort chart representing 2000 to 2023 cancer data analysis"
      >
        <rect width="640" height="200" fill="#0B0D11" />
        {[36, 72, 108, 144, 176].map((y) => (
          <line key={y} x1="32" x2="608" y1={y} y2={y} stroke="#191D26" strokeWidth="1" />
        ))}
        <path
          d="M 32 134 C 140 120, 260 106, 380 112 S 520 90, 608 78"
          fill="none"
          stroke="#F2B705"
          strokeWidth="2.5"
        />
        <path
          d="M 32 88 C 140 94, 260 106, 380 126 S 520 144, 608 150"
          fill="none"
          stroke="#9CA3B2"
          strokeWidth="1.6"
        />
        <path
          d="M 32 114 C 140 102, 260 84, 380 98 S 520 108, 608 102"
          fill="none"
          stroke="#5C6578"
          strokeWidth="1.5"
        />
        <path
          d="M 32 158 C 140 150, 260 138, 380 130 S 520 122, 608 118"
          fill="none"
          stroke="#464E5F"
          strokeWidth="1.4"
          strokeDasharray="4 4"
        />
        <path
          d="M 32 168 C 140 164, 260 158, 380 156 S 520 150, 608 154"
          fill="none"
          stroke="#353C4A"
          strokeWidth="1.4"
        />
        <g fontFamily="IBM Plex Mono, monospace" fontSize="11" fill="#949BA9">
          <text x="32" y="192">2000</text>
          <text x="320" y="192" textAnchor="middle">Illustrative Layout (5 Cancer Types)</text>
          <text x="608" y="192" textAnchor="end">2023</text>
        </g>
      </svg>
    );
  }

  // 'aiu-app' schematic mobile screens preview
  return (
    <svg
      viewBox="0 0 640 200"
      className="block h-full w-full"
      role="img"
      aria-label="Schematic Android interface layout representing the AIU Youth Fest mobile app"
    >
      <rect width="640" height="200" fill="#0B0D11" />
      <g>
        {/* Left screen */}
        <rect x="132" y="28" width="110" height="156" rx="14" fill="#11141B" stroke="#2D3340" strokeWidth="1.4" />
        <rect x="148" y="46" width="52" height="8" rx="3" fill="#343B4A" />
        <rect x="148" y="64" width="78" height="30" rx="6" fill="#181C25" stroke="#262C38" />
        <rect x="148" y="102" width="78" height="30" rx="6" fill="#181C25" stroke="#262C38" />
        <rect x="148" y="140" width="78" height="26" rx="6" fill="#181C25" stroke="#262C38" />

        {/* Center primary screen */}
        <rect x="260" y="16" width="120" height="172" rx="16" fill="#141820" stroke="#F2B705" strokeWidth="1.8" />
        <rect x="298" y="26" width="44" height="4" rx="2" fill="#2D3340" />
        <rect x="276" y="44" width="66" height="9" rx="3" fill="#F2B705" />
        <rect x="276" y="60" width="48" height="6" rx="2" fill="#6F7889" />
        <rect x="276" y="78" width="88" height="40" rx="6" fill="#1D1A10" stroke="#F2B705" strokeOpacity="0.45" />
        <rect x="276" y="128" width="41" height="22" rx="5" fill="#1E232E" />
        <rect x="323" y="128" width="41" height="22" rx="5" fill="#1E232E" />
        <rect x="276" y="160" width="88" height="12" rx="4" fill="#252B37" />

        {/* Right screen */}
        <rect x="398" y="28" width="110" height="156" rx="14" fill="#11141B" stroke="#2D3340" strokeWidth="1.4" />
        <rect x="414" y="46" width="78" height="58" rx="6" fill="#151922" stroke="#262C38" />
        <circle cx="446" cy="74" r="7" fill="none" stroke="#F2B705" strokeWidth="1.6" />
        <circle cx="446" cy="74" r="2" fill="#F2B705" />
        <line x1="414" y1="122" x2="486" y2="122" stroke="#2A303D" strokeWidth="6" strokeLinecap="round" />
        <line x1="414" y1="138" x2="468" y2="138" stroke="#232936" strokeWidth="6" strokeLinecap="round" />
        <line x1="414" y1="154" x2="480" y2="154" stroke="#232936" strokeWidth="6" strokeLinecap="round" />
      </g>
    </svg>
  );
}
