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

    const hues = ['#FBBF24', '#F59E0B', '#F97316', '#EA580C', '#FDE68A', '#FB923C'];
    let embers: Ember[] = [];

    const createEmber = (randomY: boolean): Ember => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 10 + Math.random() * 28,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -(0.35 + Math.random() * 0.65),
      size: 1.3 + Math.random() * 1.9,
      alpha: 0.42 + Math.random() * 0.44,
      phase: Math.random() * Math.PI * 2,
      hue: hues[Math.floor(Math.random() * hues.length)],
    });

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const isMobile = width < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = isMobile ? 9 : 30;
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
        e.x += e.vx + Math.sin(t * 1.25 + e.phase) * 0.28;
        e.y += e.vy;

        if (e.y < -14 || e.x < -18 || e.x > width + 18) {
          embers[i] = createEmber(false);
          continue;
        }

        const heightFade = Math.min(1, e.y / (height * 0.28)) * Math.min(1, (height - e.y + 24) / 70);
        const flicker = 0.78 + 0.22 * Math.sin(t * 3.6 + e.phase);
        const a = Math.max(0, e.alpha * heightFade * flicker);

        ctx.save();
        ctx.globalAlpha = a * 0.45;
        ctx.fillStyle = e.hue;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size * 3.2, 0, Math.PI * 2);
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
        width="40"
        height="10"
        viewBox="0 0 40 10"
        fill="none"
        className="shrink-0 rune-marks"
      >
        <path d="M5 1 L9 5 L5 9 L1 5 Z" stroke="#FBBF24" strokeWidth="1.1" />
        <path d="M14 2 L19 5 L14 8" stroke="#F97316" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="24" y1="1.5" x2="24" y2="8.5" stroke="#7DD3FC" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M29 5 L32 2 L35 5 L32 8 Z" stroke="#FBBF24" strokeWidth="1" fill="#F59E0B" fillOpacity="0.32" />
      </svg>
      <span className="rune-line h-[1.5px] flex-1 origin-left bg-gradient-to-r from-[#FBBF24] via-[#F97316]/65 to-[#7DD3FC]/20" />
    </div>
  );
}

/**
 * Hero-scoped concentric rings — clearly visible behind the hero artwork,
 * pausing automatically when scrolled off-screen or when the tab is hidden.
 */
export function HeroTimeRings() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    let inView = true;
    let tabActive = !document.hidden;
    const sync = () => setPaused(!(inView && tabActive));

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        sync();
      },
      { threshold: 0.02 }
    );
    observer.observe(el);

    const onVisibility = () => {
      tabActive = !document.hidden;
      sync();
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="print-hide pointer-events-none absolute inset-0 z-0 flex items-center justify-end overflow-hidden"
    >
      <svg
        viewBox="0 0 900 900"
        className="h-[740px] w-[740px] translate-x-[18%] opacity-[0.22] sm:h-[860px] sm:w-[860px]"
        fill="none"
      >
        <g
          className={`time-ring-outer ${paused ? 'is-paused' : ''}`}
          style={{ transformOrigin: '450px 450px' }}
        >
          <circle cx="450" cy="450" r="415" stroke="#FBBF24" strokeWidth="1.2" strokeDasharray="4 14" />
          <circle cx="450" cy="450" r="378" stroke="#7DD3FC" strokeWidth="0.9" strokeOpacity="0.65" />
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i * Math.PI * 2) / 24;
            const r1 = i % 3 === 0 ? 364 : 372;
            const r2 = 386;
            return (
              <line
                key={i}
                x1={450 + Math.cos(angle) * r1}
                y1={450 + Math.sin(angle) * r1}
                x2={450 + Math.cos(angle) * r2}
                y2={450 + Math.sin(angle) * r2}
                stroke={i % 6 === 0 ? '#F97316' : i % 3 === 0 ? '#FBBF24' : '#7DD3FC'}
                strokeWidth={i % 6 === 0 ? '1.6' : '0.8'}
                strokeOpacity={i % 3 === 0 ? '0.9' : '0.55'}
              />
            );
          })}
        </g>

        <g
          className={`time-ring-mid ${paused ? 'is-paused' : ''}`}
          style={{ transformOrigin: '450px 450px' }}
        >
          <circle
            cx="450"
            cy="450"
            r="298"
            stroke="#F97316"
            strokeWidth="1.1"
            strokeDasharray="86 24 18 24"
          />
          <circle cx="450" cy="450" r="260" stroke="#FBBF24" strokeWidth="0.7" strokeDasharray="2 10" />
        </g>

        <g
          className={`time-ring-inner ${paused ? 'is-paused' : ''}`}
          style={{ transformOrigin: '450px 450px' }}
        >
          <circle cx="450" cy="450" r="185" stroke="#7DD3FC" strokeWidth="0.9" strokeDasharray="48 48" strokeOpacity="0.8" />
          <circle cx="450" cy="450" r="142" stroke="#FBBF24" strokeWidth="0.8" />
        </g>
      </svg>
    </div>
  );
}

/**
 * 4. Subtle slowly turning concentric time-rings backdrop behind body sections.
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
        className="h-[118vmax] w-[118vmax] max-w-[1400px] max-h-[1400px] opacity-[0.045]"
        fill="none"
      >
        {/* Outer slowly rotating ring */}
        <g
          className={`time-ring-outer ${paused ? 'is-paused' : ''}`}
          style={{ transformOrigin: '600px 600px' }}
        >
          <circle cx="600" cy="600" r="540" stroke="#F59E0B" strokeWidth="0.9" strokeDasharray="3 14" />
          <circle cx="600" cy="600" r="496" stroke="#7DD3FC" strokeWidth="0.6" />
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
                stroke={i % 6 === 0 ? '#F97316' : '#CBD5E1'}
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
            stroke="#FBBF24"
            strokeWidth="0.8"
            strokeDasharray="90 28 16 28"
          />
          <circle cx="600" cy="600" r="340" stroke="#7DD3FC" strokeWidth="0.5" strokeDasharray="2 10" />
        </g>

        {/* Inner slow ring */}
        <g
          className={`time-ring-inner ${paused ? 'is-paused' : ''}`}
          style={{ transformOrigin: '600px 600px' }}
        >
          <circle cx="600" cy="600" r="240" stroke="#F59E0B" strokeWidth="0.7" strokeDasharray="48 64" />
          <circle cx="600" cy="600" r="185" stroke="#CBD5E1" strokeWidth="0.5" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Scroll-reveal fade and slide wrapper. Runs once per section and respects reduced motion.
 */
interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function ScrollReveal({ children, className = '', delayMs = 0 }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`scroll-reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * One-time numeric count-up animation triggered on scroll. Respects prefers-reduced-motion.
 */
interface CountUpNumberProps {
  target: number;
  decimals?: number;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

export function CountUpNumber({
  target,
  decimals = 1,
  suffix = '',
  durationMs = 1150,
  className = '',
}: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [displayValue, setDisplayValue] = useState(() =>
    prefersReducedMotion() ? target : 0
  );
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      setDisplayValue(target);
      return;
    }

    let rafId: number | null = null;
    const startAnimation = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const start = performance.now();

      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(target * eased);
        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setDisplayValue(target);
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [target, durationMs]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {displayValue.toFixed(decimals)}
      {suffix}
    </span>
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
      const isMobile = width < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = isMobile ? 7 : 20;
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
    const isMobile = width < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.5);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = isMobile ? 26 : 70;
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
    <div className="mt-8 border-t border-[#2A354D] pt-6">
      <button
        type="button"
        onClick={() => setRevealed((prev) => !prev)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-expanded={isBright}
        className="group flex w-full max-w-xl flex-col items-start gap-3 text-left rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-4 focus-visible:ring-offset-[#121826]"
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
                  stopColor="#FBBF24"
                  stopOpacity={isBright ? '0.58' : '0.26'}
                />
                <stop
                  offset="55%"
                  stopColor="#F97316"
                  stopOpacity={isBright ? '0.22' : '0.07'}
                />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Candle halo glow */}
            <circle
              cx="84"
              cy="17"
              r={isBright ? '27' : '18'}
              fill="url(#candleAura)"
              className="candle-reveal transition-opacity duration-300"
            />

            {/* Minimal line-art open book */}
            <path
              d="M6 15 C16 12, 26 12, 34 17 L34 39 C26 35, 16 35, 6 38 Z"
              stroke={isBright ? '#FDE68A' : '#CBD5E1'}
              strokeWidth="1.35"
              strokeLinejoin="round"
              className="candle-reveal transition-colors duration-300"
            />
            <path
              d="M62 15 C52 12, 42 12, 34 17 L34 39 C42 35, 52 35, 62 38 Z"
              stroke={isBright ? '#FDE68A' : '#CBD5E1'}
              strokeWidth="1.35"
              strokeLinejoin="round"
              className="candle-reveal transition-colors duration-300"
            />
            {/* Delicate page line marks */}
            <g
              stroke={isBright ? '#FBBF24' : '#7DD3FC'}
              strokeWidth="0.95"
              strokeLinecap="round"
              strokeOpacity={isBright ? '0.8' : '0.5'}
            >
              <line x1="12" y1="22" x2="28" y2="21.5" />
              <line x1="12" y1="27" x2="26" y2="26.5" />
              <line x1="12" y1="32" x2="23" y2="31.5" />
              <line x1="40" y1="21.5" x2="56" y2="22" />
              <line x1="42" y1="26.5" x2="56" y2="27" />
              <line x1="44" y1="31.5" x2="56" y2="32" />
            </g>

            {/* Candle holder base & taper */}
            <line x1="77" y1="39" x2="91" y2="39" stroke="#CBD5E1" strokeWidth="1.3" strokeLinecap="round" />
            <rect x="81" y="25" width="6" height="14" rx="1" stroke="#CBD5E1" strokeWidth="1.25" />
            {/* Wick */}
            <line x1="84" y1="25" x2="84" y2="22" stroke="#E2E8F0" strokeWidth="1" strokeLinecap="round" />
            {/* Flickering flame */}
            <g className="candle-flame">
              <path
                d="M84 10 C87.2 15, 87.8 19.5, 84 22 C80.2 19.5, 80.8 15, 84 10 Z"
                fill={isBright ? '#FDE68A' : '#F97316'}
                fillOpacity={isBright ? '0.98' : '0.88'}
              />
              <path
                d="M84 14.5 C85.4 17, 85.5 19.3, 84 20.6 C82.5 19.3, 82.6 17, 84 14.5 Z"
                fill="#FFFBEB"
                fillOpacity={isBright ? '0.98' : '0.78'}
              />
            </g>
          </svg>
        </div>

        <div className="space-y-1.5">
          <p className="text-base italic leading-relaxed text-[#E2E8F0]">
            &ldquo;I&apos;d rather sharpen the question than the sword.&rdquo;
          </p>
          <p
            className={`candle-reveal text-sm font-medium text-[#FBBF24] transition-[opacity,transform] duration-300 ${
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

interface BulbSpec {
  id: string;
  letter?: string;
  color: string;
  glow: string;
  dropPx: number;
  flanking?: boolean;
}

const STRING_BULBS: BulbSpec[] = [
  { id: 'f1', color: '#A78BFA', glow: 'rgba(167, 139, 250, 0.72)', dropPx: 14, flanking: true },
  { id: 'f2', color: '#38BDF8', glow: 'rgba(56, 189, 248, 0.72)', dropPx: 22, flanking: true },
  { id: 's', letter: 'S', color: '#EF4444', glow: 'rgba(239, 68, 68, 0.85)', dropPx: 28 },
  { id: 'u', letter: 'U', color: '#FBBF24', glow: 'rgba(251, 191, 36, 0.85)', dropPx: 32 },
  { id: 'm', letter: 'M', color: '#34D399', glow: 'rgba(52, 211, 153, 0.85)', dropPx: 34 },
  { id: 'i', letter: 'I', color: '#60A5FA', glow: 'rgba(96, 165, 250, 0.85)', dropPx: 31 },
  { id: 't', letter: 'T', color: '#FB923C', glow: 'rgba(251, 146, 60, 0.85)', dropPx: 26 },
  { id: 'f3', color: '#F87171', glow: 'rgba(248, 113, 113, 0.72)', dropPx: 20, flanking: true },
  { id: 'f4', color: '#FBBF24', glow: 'rgba(251, 191, 36, 0.72)', dropPx: 14, flanking: true },
];

const DRIFT_SPECKS = [
  { left: '10%', top: '34%', size: 3, delay: '0s', duration: '5.4s', color: '#BFDBFE' },
  { left: '21%', top: '62%', size: 2.5, delay: '0.7s', duration: '4.8s', color: '#FECACA' },
  { left: '34%', top: '44%', size: 3.5, delay: '1.1s', duration: '5.8s', color: '#E2E8F0' },
  { left: '47%', top: '72%', size: 2.5, delay: '0.3s', duration: '5.1s', color: '#93C5FD' },
  { left: '58%', top: '38%', size: 3, delay: '1.4s', duration: '5.5s', color: '#FCA5A5' },
  { left: '69%', top: '66%', size: 2.5, delay: '0.9s', duration: '4.9s', color: '#E2E8F0' },
  { left: '81%', top: '46%', size: 3.5, delay: '0.5s', duration: '5.6s', color: '#BFDBFE' },
  { left: '90%', top: '70%', size: 2.5, delay: '1.2s', duration: '5.2s', color: '#FECACA' },
  { left: '15%', top: '80%', size: 2, delay: '0.2s', duration: '5.0s', color: '#CBD5E1' },
  { left: '75%', top: '28%', size: 2.5, delay: '1.6s', duration: '5.3s', color: '#93C5FD' },
];

interface LightsEasterEggProps {
  active: boolean;
  onActivate: () => void;
  onDismiss: () => void;
}

/**
 * Hidden 1980s supernatural-mystery inspired easter egg.
 * Triggered by typing "lights" on keyboard or long-pressing the footer copyright line.
 * Gently lights S-U-M-I-T (<= 2 changes/sec), dims to a cool red-blue tint with drifting specks,
 * and restores after 6 seconds or on Escape / tap. Respects prefers-reduced-motion.
 */
export function LightsEasterEgg({ active, onActivate, onDismiss }: LightsEasterEggProps) {
  const [litCount, setLitCount] = useState(0);
  const [dimmed, setDimmed] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);
  const [reduced, setReduced] = useState(false);

  // Keyboard trigger: typing "lights"
  useEffect(() => {
    let buffer = '';
    const secret = 'lights';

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
          onActivate();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onActivate]);

  // Sequence & Escape dismissal
  useEffect(() => {
    if (!active) {
      setLitCount(0);
      setDimmed(false);
      setFadingOut(false);
      return;
    }

    const isReduced = prefersReducedMotion();
    setReduced(isReduced);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onDismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const timers: number[] = [];

    if (isReduced) {
      // Show all bulbs lit steadily without flicker or drifting
      setLitCount(5);
      setDimmed(true);
      timers.push(window.setTimeout(() => setFadingOut(true), 5500));
      timers.push(window.setTimeout(() => onDismiss(), 6000));
    } else {
      // Strictly 600ms between state changes (1.67 changes/sec, never > 2/sec)
      timers.push(window.setTimeout(() => setLitCount(1), 600));
      timers.push(window.setTimeout(() => setLitCount(2), 1200));
      timers.push(window.setTimeout(() => setLitCount(3), 1800));
      timers.push(window.setTimeout(() => setLitCount(4), 2400));
      timers.push(window.setTimeout(() => setLitCount(5), 3000));
      timers.push(window.setTimeout(() => setDimmed(true), 3600));
      timers.push(window.setTimeout(() => setFadingOut(true), 5400));
      timers.push(window.setTimeout(() => onDismiss(), 6000));
    }

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [active, onDismiss]);

  if (!active) return null;

  const letterOrder = ['S', 'U', 'M', 'I', 'T'];

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Coloured string lights spelling S-U-M-I-T. Press Escape or tap anywhere to return to normal."
      onClick={onDismiss}
      className={`print-hide fixed inset-0 z-50 cursor-pointer select-none transition-opacity duration-500 ${
        fadingOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Cool red-blue atmospheric dim overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: dimmed ? 1 : 0.25,
          background: dimmed
            ? 'radial-gradient(60% 55% at 18% 22%, rgba(185, 28, 28, 0.32) 0%, transparent 72%), radial-gradient(65% 60% at 84% 78%, rgba(29, 78, 216, 0.36) 0%, transparent 72%), rgba(7, 12, 24, 0.56)'
            : 'rgba(7, 12, 24, 0.22)',
        }}
      />

      {/* A few drifting translucent specks (skipped under prefers-reduced-motion) */}
      {!reduced && dimmed && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {DRIFT_SPECKS.map((s, idx) => (
            <span
              key={idx}
              className="lights-speck absolute rounded-full"
              style={{
                left: s.left,
                top: s.top,
                width: `${s.size}px`,
                height: `${s.size}px`,
                backgroundColor: s.color,
                boxShadow: `0 0 8px ${s.color}`,
                animationDelay: s.delay,
                animationDuration: s.duration,
              }}
            />
          ))}
        </div>
      )}

      {/* String of coloured bulbs across the top edge */}
      <div className="pointer-events-none relative mx-auto w-full max-w-5xl px-4 pt-2 sm:px-8 safe-top safe-x">
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 54"
          preserveAspectRatio="none"
          className="block h-12 w-full overflow-visible"
        >
          <path
            d="M 0 10 Q 500 54 1000 10"
            fill="none"
            stroke="#1E293B"
            strokeWidth="2.5"
          />
        </svg>

        <div className="-mt-10 flex items-start justify-around px-2 sm:justify-between sm:px-6">
          {STRING_BULBS.map((bulb) => {
            const letterIdx = bulb.letter ? letterOrder.indexOf(bulb.letter) : -1;
            const isLetterBulb = letterIdx >= 0;
            const isLit = isLetterBulb ? litCount > letterIdx : dimmed;
            const isCurrent = isLetterBulb && litCount === letterIdx + 1 && !reduced;

            return (
              <div
                key={bulb.id}
                style={{ marginTop: `${bulb.dropPx}px` }}
                className={`flex flex-col items-center ${bulb.flanking ? 'hidden sm:flex' : 'flex'}`}
              >
                {/* Small bulb socket */}
                <span className="h-2 w-2.5 rounded-t-[2px] bg-[#334155]" />
                {/* Vintage rounded bulb */}
                <span
                  className="block h-6 w-4 rounded-b-full rounded-t-[5px] border transition-[background-color,box-shadow,opacity,border-color] duration-500 sm:h-7 sm:w-[18px]"
                  style={{
                    backgroundColor: isLit ? bulb.color : '#1E293B',
                    borderColor: isLit ? '#F8FAFC' : '#334155',
                    opacity: isLit ? 1 : 0.48,
                    boxShadow: isLit
                      ? `0 0 ${isCurrent ? '24px 6px' : '16px 3px'} ${bulb.glow}`
                      : 'none',
                  }}
                />
                {bulb.letter && (
                  <span
                    className="mt-2 font-mono text-xs font-bold tracking-wider transition-[color,opacity,text-shadow] duration-500 sm:text-sm"
                    style={{
                      color: isLit ? '#F8FAFC' : '#64748B',
                      opacity: isLit ? 1 : 0.45,
                      textShadow: isLit ? `0 0 12px ${bulb.glow}` : 'none',
                    }}
                  >
                    {bulb.letter}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
