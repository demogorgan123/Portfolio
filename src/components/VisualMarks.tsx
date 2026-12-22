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
    note: 'Baseline symmetric density where mean and median coincide (skewness = 0).',
  },
  skewed: {
    label: 'Skewed',
    title: 'Right-Skewed Cohort Density',
    formula: 'f(x) ∝ (1 / xσ) · e^(−(ln x − μ)² / 2σ²)',
    note: 'Long right tail typical of survival duration and skewed registry variables.',
  },
  survival: {
    label: 'Survival',
    title: 'Monotonic Survival Function',
    formula: 'S(t) = P(T > t) = exp(−(t / λ)^k)',
    note: 'Illustrative decay profile modeling probability of event-free follow-up.',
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
    const t = i / samples; // 0..1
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
  const height = 320;
  const padX = 36;
  const padY = 30;

  const active = useMemo(() => buildCurvePath(mode, width, height, padX, padY), [mode]);
  const normalRef = useMemo(() => buildCurvePath('normal', width, height, padX, padY), []);
  const skewedRef = useMemo(() => buildCurvePath('skewed', width, height, padX, padY), []);

  const meta = CURVE_META[mode];

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-[#232730] bg-[#101216] p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#787F8E]">Interactive Curve Study</p>
          <h2 className="mt-1 font-display text-lg font-semibold text-[#F4F4F6]">{meta.title}</h2>
        </div>

        <div
          role="tablist"
          aria-label="Statistical curve view"
          className="flex items-center gap-1 rounded-lg bg-[#08090B] p-1 border border-[#232730]"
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
                    : 'text-[#787F8E] hover:text-[#F4F4F6]'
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
          className="h-auto w-full block"
          role="img"
          aria-label={`${meta.title} mathematical visualization`}
        >
          <defs>
            <linearGradient id="accentAreaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F2B705" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#F2B705" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* Subtle coordinate grid */}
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

          {/* Baseline axes */}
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

          {/* Quiet secondary reference curves */}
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

          {/* Active curve area + crisp amber line */}
          <path d={active.areaPath} fill="url(#accentAreaFill)" />
          <path
            d={active.linePath}
            fill="none"
            stroke="#F2B705"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Reference tick markers */}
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
                fill="#787F8E"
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
        <p className="font-mono text-xs text-[#F2B705] tabular-nums">{meta.formula}</p>
        <p className="text-xs leading-relaxed text-[#A1A7B4]">{meta.note}</p>
      </div>
    </div>
  );
}

export function ProjectVisual({ type }: { type: ProjectItem['visualType'] }) {
  if (type === 'seer-trends') {
    return (
      <svg
        viewBox="0 0 640 220"
        className="h-full w-full block"
        aria-hidden="true"
      >
        <rect width="640" height="220" fill="#0B0D11" />
        {[40, 80, 120, 160, 200].map((y) => (
          <line key={y} x1="32" x2="608" y1={y} y2={y} stroke="#191D26" strokeWidth="1" />
        ))}
        {/* Five comparative schematic cohort lines */}
        <path
          d="M 32 148 C 140 132, 260 118, 380 124 S 520 100, 608 86"
          fill="none"
          stroke="#F2B705"
          strokeWidth="2.6"
        />
        <path
          d="M 32 96 C 140 104, 260 116, 380 138 S 520 158, 608 164"
          fill="none"
          stroke="#9CA3B2"
          strokeWidth="1.6"
        />
        <path
          d="M 32 126 C 140 112, 260 92, 380 108 S 520 118, 608 112"
          fill="none"
          stroke="#565E70"
          strokeWidth="1.5"
        />
        <path
          d="M 32 174 C 140 164, 260 152, 380 144 S 520 134, 608 128"
          fill="none"
          stroke="#3E4554"
          strokeWidth="1.4"
          strokeDasharray="4 4"
        />
        <path
          d="M 32 186 C 140 182, 260 176, 380 174 S 520 168, 608 172"
          fill="none"
          stroke="#2E3440"
          strokeWidth="1.4"
        />
        <g fontFamily="IBM Plex Mono, monospace" fontSize="11" fill="#787F8E">
          <text x="32" y="210">2000</text>
          <text x="312" y="210" textAnchor="middle">Cohort Timeline (Schematic)</text>
          <text x="608" y="210" textAnchor="end">2023</text>
        </g>
      </svg>
    );
  }

  if (type === 'etl-pipeline') {
    const nodes = [
      { x: 32, label: 'SEER*Stat' },
      { x: 162, label: 'Audit' },
      { x: 292, label: 'Clean' },
      { x: 422, label: 'Verify' },
    ];
    return (
      <svg viewBox="0 0 540 160" className="h-full w-full block" aria-hidden="true">
        <rect width="540" height="160" fill="#0B0D11" />
        <line x1="82" x2="462" y1="80" y2="80" stroke="#2D3340" strokeWidth="1.5" />
        {nodes.map((n, idx) => (
          <g key={n.label}>
            <rect
              x={n.x}
              y={52}
              width="90"
              height="56"
              rx="6"
              fill={idx === 2 ? '#1A1811' : '#12151B'}
              stroke={idx === 2 ? '#F2B705' : '#2C323E'}
              strokeWidth="1.2"
            />
            <text
              x={n.x + 45}
              y={84}
              fill={idx === 2 ? '#F2B705' : '#D0D5DE'}
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
              textAnchor="middle"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (type === 'deloitte-sim') {
    const bars = [38, 62, 48, 86, 70, 56, 94];
    return (
      <svg viewBox="0 0 420 160" className="h-full w-full block" aria-hidden="true">
        <rect width="420" height="160" fill="#0B0D11" />
        <line x1="40" x2="380" y1="130" y2="130" stroke="#252A35" strokeWidth="1" />
        {bars.map((h, i) => (
          <rect
            key={i}
            x={54 + i * 46}
            y={130 - h}
            width="28"
            height={h}
            rx="3"
            fill={i === 6 ? '#F2B705' : '#1E232D'}
            stroke={i === 6 ? '#F2B705' : '#303745'}
            strokeWidth="1"
          />
        ))}
      </svg>
    );
  }

  if (type === 'statistella') {
    return (
      <svg viewBox="0 0 420 160" className="h-full w-full block" aria-hidden="true">
        <rect width="420" height="160" fill="#0B0D11" />
        {[35, 65, 95, 125].map((y) => (
          <line key={y} x1="40" x2="380" y1={y} y2={y} stroke="#191D26" strokeWidth="1" />
        ))}
        {/* Minimalist boxplot schematic */}
        {[
          { x: 100, min: 118, q1: 96, med: 82, q3: 66, max: 42, active: false },
          { x: 210, min: 124, q1: 92, med: 70, q3: 50, max: 32, active: true },
          { x: 320, min: 112, q1: 88, med: 76, q3: 60, max: 44, active: false },
        ].map((b) => (
          <g key={b.x}>
            <line
              x1={b.x}
              x2={b.x}
              y1={b.max}
              y2={b.min}
              stroke={b.active ? '#F2B705' : '#535B6B'}
              strokeWidth="1.5"
            />
            <rect
              x={b.x - 24}
              y={b.q3}
              width="48"
              height={b.q1 - b.q3}
              rx="3"
              fill={b.active ? '#1E1A0E' : '#14171E'}
              stroke={b.active ? '#F2B705' : '#404756'}
              strokeWidth="1.4"
            />
            <line
              x1={b.x - 24}
              x2={b.x + 24}
              y1={b.med}
              y2={b.med}
              stroke={b.active ? '#F2B705' : '#A1A7B4'}
              strokeWidth="2"
            />
          </g>
        ))}
      </svg>
    );
  }

  // 'debuggers' community network diagram
  return (
    <svg viewBox="0 0 420 160" className="h-full w-full block" aria-hidden="true">
      <rect width="420" height="160" fill="#0B0D11" />
      <g stroke="#2B313D" strokeWidth="1.3">
        <line x1="210" y1="80" x2="120" y2="46" />
        <line x1="210" y1="80" x2="112" y2="116" />
        <line x1="210" y1="80" x2="300" y2="44" />
        <line x1="210" y1="80" x2="312" y2="114" />
        <line x1="120" y1="46" x2="112" y2="116" />
        <line x1="300" y1="44" x2="312" y2="114" />
        <line x1="120" y1="46" x2="300" y2="44" strokeDasharray="3 3" />
      </g>
      {[
        { cx: 120, cy: 46, r: 9 },
        { cx: 112, cy: 116, r: 8 },
        { cx: 300, cy: 44, r: 9 },
        { cx: 312, cy: 114, r: 8 },
      ].map((n, i) => (
        <circle key={i} cx={n.cx} cy={n.cy} r={n.r} fill="#141820" stroke="#5E6678" strokeWidth="1.5" />
      ))}
      <circle cx="210" cy="80" r="14" fill="#1C180D" stroke="#F2B705" strokeWidth="2" />
      <circle cx="210" cy="80" r="4" fill="#F2B705" />
    </svg>
  );
}
