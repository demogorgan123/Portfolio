import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * 1. Hero floating amber embers — subtle sparks drifting upward inside the hero bounds.
 * Pauses automatically when off-screen, tab is hidden, or reduced motion is requested.
 */
export function HeroEmbers() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion()) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    let width = 0;
    let height = 0;
    let rafId: number | null = null;
    let isVisible = true;
    let isTabActive = !document.hidden;

    interface Ember {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      phase: number;
      hue: string;
    }

    const hues = ['#F2B705', '#FFD166', '#E58A1E', '#F59E0B'];
    let embers: Ember[] = [];

    const createEmber = (randomY: boolean): Ember => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 8 + Math.random() * 24,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(0.28 + Math.random() * 0.52),
      size: 1 + Math.random() * 1.6,
      alpha: 0.22 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
      hue: hues[Math.floor(Math.random() * hues.length)],
    });

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 768 ? 11 : 26;
      if (embers.length !== targetCount) {
        embers = Array.from({ length: targetCount }, () => createEmber(true));
      }
    };

    let t = 0;
    const render = () => {
      if (!isVisible || !isTabActive) {
        rafId = null;
        return;
      }

      t += 0.016;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.x += e.vx + Math.sin(t * 1.2 + e.phase) * 0.22;
        e.y += e.vy;

        if (e.y < -12 || e.x < -16 || e.x > width + 16) {
          embers[i] = createEmber(false);
          continue;
        }

        const heightFade = Math.min(1, e.y / (height * 0.35)) * Math.min(1, (height - e.y + 20) / 80);
        const flicker = 0.78 + 0.22 * Math.sin(t * 3.4 + e.phase);
        const a = Math.max(0, e.alpha * heightFade * flicker);

        ctx.save();
        ctx.globalAlpha = a * 0.4;
        ctx.fillStyle = e.hue;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size * 2.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = a;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (rafId === null && isVisible && isTabActive) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    resize();
    startLoop();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.02 }
    );
    observer.observe(parent);

    const onVisibility = () => {
      isTabActive = !document.hidden;
      if (isTabActive) startLoop();
      else stopLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      stopLoop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="print-hide pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}

/**
 * 3. Section heading thin golden line that draws itself on scroll,
 * accompanied by tiny original invented geometric rune-like marks.
 */
export function SectionHeadingRule() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      setDrawn(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`rune-rule mt-4 flex items-center gap-2.5 max-w-[210px] ${drawn ? 'is-drawn' : ''}`}
    >
      {/* Original minimalist geometric glyph marks */}
      <svg
        width="38"
        height="10"
        viewBox="0 0 38 10"
        fill="none"
        className="shrink-0 rune-marks"
      >
        <path d="M5 1 L9 5 L5 9 L1 5 Z" stroke="#F2B705" strokeWidth="1" />
        <path d="M14 2 L19 5 L14 8" stroke="#F2B705" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="24" y1="1.5" x2="24" y2="8.5" stroke="#F2B705" strokeWidth="1" strokeLinecap="round" />
        <path d="M29 5 L32 2 L35 5 L32 8 Z" stroke="#F2B705" strokeWidth="0.9" fill="#F2B705" fillOpacity="0.25" />
      </svg>
      <span className="rune-line h-px flex-1 origin-left bg-gradient-to-r from-[#F2B705]/90 via-[#F2B705]/45 to-transparent" />
    </div>
  );
}

/**
 * 4. Faint slowly turning concentric time-rings backdrop.
 * Pauses automatically when tab is hidden or reduced motion is preferred.
 */
export function TimeRingsBackground() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="print-hide pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden"
    >
      <svg
        viewBox="0 0 1200 1200"
        className="h-[118vmax] w-[118vmax] max-w-[1400px] max-h-[1400px] opacity-[0.065]"
        fill="none"
      >
        {/* Outer slowly rotating ring */}
        <g
          className={`time-ring-outer ${paused ? 'is-paused' : ''}`}
          style={{ transformOrigin: '600px 600px' }}
        >
          <circle cx="600" cy="600" r="540" stroke="#F2B705" strokeWidth="0.9" strokeDasharray="3 14" />
          <circle cx="600" cy="600" r="496" stroke="#A1A7B4" strokeWidth="0.7" />
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i * Math.PI * 2) / 24;
            const r1 = i % 3 === 0 ? 482 : 490;
            const r2 = 504;
            return (
              <line
                key={i}
                x1={600 + Math.cos(angle) * r1}
                y1={600 + Math.sin(angle) * r1}
                x2={600 + Math.cos(angle) * r2}
                y2={600 + Math.sin(angle) * r2}
                stroke={i % 6 === 0 ? '#F2B705' : '#A1A7B4'}
                strokeWidth={i % 6 === 0 ? '1.2' : '0.6'}
              />
            );
          })}
        </g>

        {/* Middle counter-rotating astrolabe arc ring */}
        <g
          className={`time-ring-mid ${paused ? 'is-paused' : ''}`}
          style={{ transformOrigin: '600px 600px' }}
        >
          <circle
            cx="600"
            cy="600"
            r="390"
            stroke="#F2B705"
            strokeWidth="0.8"
            strokeDasharray="90 28 16 28"
          />
          <circle cx="600" cy="600" r="340" stroke="#A1A7B4" strokeWidth="0.5" strokeDasharray="2 10" />
        </g>

        {/* Inner slow ring */}
        <g
          className={`time-ring-inner ${paused ? 'is-paused' : ''}`}
          style={{ transformOrigin: '600px 600px' }}
        >
          <circle cx="600" cy="600" r="240" stroke="#F2B705" strokeWidth="0.7" strokeDasharray="48 64" />
          <circle cx="600" cy="600" r="185" stroke="#A1A7B4" strokeWidth="0.5" />
        </g>
      </svg>
    </div>
  );
}

/**
 * 5. Energy-shield card wrapper: illuminates a subtle amber border glow following the cursor.
 */
interface ShieldCardProps {
  children: ReactNode;
  className?: string;
}

export function ShieldCard({ children, className = '' }: ShieldCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--shield-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--shield-y', `${e.clientY - rect.top}px`);
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`shield-card relative overflow-hidden ${className}`}
    >
      <span aria-hidden="true" className="shield-card-glow" />
      {children}
    </article>
  );
}

/**
 * 6. Footer light falling snow — confined strictly to the footer bounds.
 * Pauses off-screen, when tab is hidden, or under prefers-reduced-motion.
 */
export function FooterSnow() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion()) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    let width = 0;
    let height = 0;
    let rafId: number | null = null;
    let isVisible = false;
    let isTabActive = !document.hidden;

    interface Flake {
      x: number;
      y: number;
      vy: number;
      size: number;
      alpha: number;
      phase: number;
    }

    let flakes: Flake[] = [];

    const createFlake = (randomY: boolean): Flake => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -6,
      vy: 0.25 + Math.random() * 0.42,
      size: 0.9 + Math.random() * 1.4,
      alpha: 0.16 + Math.random() * 0.34,
      phase: Math.random() * Math.PI * 2,
    });

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 768 ? 12 : 28;
      if (flakes.length !== targetCount) {
        flakes = Array.from({ length: targetCount }, () => createFlake(true));
      }
    };

    let t = 0;
    const render = () => {
      if (!isVisible || !isTabActive) {
        rafId = null;
        return;
      }

      t += 0.016;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.x += Math.sin(t * 0.9 + f.phase) * 0.2;
        f.y += f.vy;

        if (f.y > height + 8) {
          flakes[i] = createFlake(false);
          continue;
        }

        ctx.globalAlpha = f.alpha;
        ctx.fillStyle = '#E6EAF2';
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = window.requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (rafId === null && isVisible && isTabActive) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    resize();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.02 }
    );
    observer.observe(parent);

    const onVisibility = () => {
      isTabActive = !document.hidden;
      if (isTabActive) startLoop();
      else stopLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      stopLoop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="print-hide pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}

/**
 * 7. Hidden keyboard Easter egg: typing "dragon" triggers a short burst of amber embers.
 * Ignores keystrokes inside form fields and respects prefers-reduced-motion.
 */
export function DragonEmberBurst() {
  const [burstKey, setBurstKey] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let buffer = '';
    const secret = 'dragon';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key.length === 1 && /[a-zA-Z]/.test(e.key)) {
        buffer = (buffer + e.key.toLowerCase()).slice(-secret.length);
        if (buffer === secret) {
          buffer = '';
          if (!prefersReducedMotion()) {
            setBurstKey((prev) => prev + 1);
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (burstKey === 0) return;
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion()) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = width < 768 ? 42 : 90;
    const colors = ['#F2B705', '#FFD166', '#FB923C', '#F59E0B', '#FEF08A'];

    const sparks = Array.from({ length: count }, () => ({
      x: -20 - Math.random() * 140,
      y: height * (0.35 + Math.random() * 0.65),
      vx: 4.5 + Math.random() * 9.5,
      vy: -(2.2 + Math.random() * 5.2),
      size: 1.4 + Math.random() * 2.8,
      life: 1,
      decay: 0.008 + Math.random() * 0.009,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    let rafId: number | null = null;
    const start = performance.now();

    const frame = (now: number) => {
      const elapsed = now - start;
      ctx.clearRect(0, 0, width, height);

      let alive = false;
      for (const s of sparks) {
        if (s.life <= 0) continue;
        alive = true;
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.03; // gentle arc
        s.life -= s.decay;

        const a = Math.max(0, s.life);
        ctx.save();
        ctx.globalAlpha = a * 0.35;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 3.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = a;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (alive && elapsed < 2600) {
        rafId = window.requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, width, height);
        setBurstKey(0);
      }
    };

    rafId = window.requestAnimationFrame(frame);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, width, height);
    };
  }, [burstKey]);

  if (burstKey === 0) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="print-hide pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}

/**
 * Subtle "sharp mind" touch for the About section:
 * original line-art open book + softly flickering candle that glows brighter on hover/tap
 * to reveal the companion maxim.
 */
export function OpenBookCandle() {
  const [revealed, setRevealed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const isBright = revealed || hovered;

  return (
    <div className="mt-8 border-t border-[#232730] pt-6">
      <button
        type="button"
        onClick={() => setRevealed((prev) => !prev)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-expanded={isBright}
        className="group flex w-full max-w-xl flex-col items-start gap-3 text-left rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0B0D10]"
      >
        <div className="relative flex items-center gap-4">
          <svg
            width="104"
            height="46"
            viewBox="0 0 104 46"
            fill="none"
            aria-hidden="true"
            className="overflow-visible"
          >
            <defs>
              <radialGradient id="candleAura" cx="50%" cy="50%" r="50%">
                <stop
                  offset="0%"
                  stopColor="#F2B705"
                  stopOpacity={isBright ? '0.46' : '0.18'}
                />
                <stop
                  offset="55%"
                  stopColor="#F2B705"
                  stopOpacity={isBright ? '0.14' : '0.04'}
                />
                <stop offset="100%" stopColor="#F2B705" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Candle halo glow */}
            <circle
              cx="84"
              cy="17"
              r={isBright ? '25' : '16'}
              fill="url(#candleAura)"
              className="candle-reveal transition-opacity duration-300"
            />

            {/* Minimal line-art open book */}
            <path
              d="M6 15 C16 12, 26 12, 34 17 L34 39 C26 35, 16 35, 6 38 Z"
              stroke={isBright ? '#D9C27B' : '#949BA9'}
              strokeWidth="1.25"
              strokeLinejoin="round"
              className="candle-reveal transition-colors duration-300"
            />
            <path
              d="M62 15 C52 12, 42 12, 34 17 L34 39 C42 35, 52 35, 62 38 Z"
              stroke={isBright ? '#D9C27B' : '#949BA9'}
              strokeWidth="1.25"
              strokeLinejoin="round"
              className="candle-reveal transition-colors duration-300"
            />
            {/* Delicate page line marks */}
            <g
              stroke={isBright ? '#F2B705' : '#586070'}
              strokeWidth="0.9"
              strokeLinecap="round"
              strokeOpacity={isBright ? '0.65' : '0.7'}
            >
              <line x1="12" y1="22" x2="28" y2="21.5" />
              <line x1="12" y1="27" x2="26" y2="26.5" />
              <line x1="12" y1="32" x2="23" y2="31.5" />
              <line x1="40" y1="21.5" x2="56" y2="22" />
              <line x1="42" y1="26.5" x2="56" y2="27" />
              <line x1="44" y1="31.5" x2="56" y2="32" />
            </g>

            {/* Candle holder base & taper */}
            <line x1="77" y1="39" x2="91" y2="39" stroke="#949BA9" strokeWidth="1.2" strokeLinecap="round" />
            <rect x="81" y="25" width="6" height="14" rx="1" stroke="#A1A7B4" strokeWidth="1.2" />
            {/* Wick */}
            <line x1="84" y1="25" x2="84" y2="22" stroke="#D0D5DE" strokeWidth="1" strokeLinecap="round" />
            {/* Flickering flame */}
            <g className="candle-flame">
              <path
                d="M84 10 C87.2 15, 87.8 19.5, 84 22 C80.2 19.5, 80.8 15, 84 10 Z"
                fill={isBright ? '#FFD166' : '#F2B705'}
                fillOpacity={isBright ? '0.96' : '0.8'}
              />
              <path
                d="M84 14.5 C85.4 17, 85.5 19.3, 84 20.6 C82.5 19.3, 82.6 17, 84 14.5 Z"
                fill="#FFF4CC"
                fillOpacity={isBright ? '0.95' : '0.65'}
              />
            </g>
          </svg>
        </div>

        <div className="space-y-1.5">
          <p className="text-sm italic leading-relaxed text-[#D0D5DE]">
            &ldquo;I&apos;d rather sharpen the question than the sword.&rdquo;
          </p>
          <p
            className={`candle-reveal text-xs font-medium text-[#F2B705] transition-[opacity,transform] duration-300 ${
              isBright ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'
            }`}
          >
            &ldquo;Good data beats a loud opinion.&rdquo;
          </p>
        </div>
      </button>
    </div>
  );
}
