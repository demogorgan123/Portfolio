import { useEffect, useRef } from 'react';

interface GaltonBoardProps {
  /** 'desktop' fills behind hero content; 'mobile' renders compactly below the buttons */
  variant: 'desktop' | 'mobile';
  className?: string;
}

interface FallingBall {
  /** Precomputed random binomial steps: -1 (left) or +1 (right) for each peg row */
  path: number[];
  /** Current continuous row index (0 = above first peg, rows = entering bin) */
  progress: number;
  /** Speed in rows per second */
  speed: number;
  /** Final bin index (0..rows) */
  binIndex: number;
  /** Target slot height inside the bin once landed */
  targetStackIndex: number;
  /** Vertical pixel offset from the final resting spot while settling */
  hue: string;
}

const AMBER_HUES = ['#FDE68A', '#FBBF24', '#F59E0B', '#FB923C'];

function checkPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Smooth Gaussian bell curve height in [0, 1] centered at meanBin with std sigmaBins */
function gaussianNormalized(binPos: number, meanBin: number, sigmaBins: number): number {
  const z = (binPos - meanBin) / sigmaBins;
  return Math.exp(-0.5 * z * z);
}

/** Binomial probability P(X = k) for n fair trials, used to size the theoretical peak */
function binomialPMF(n: number, k: number): number {
  let coeff = 1;
  const r = Math.min(k, n - k);
  for (let i = 1; i <= r; i++) {
    coeff = (coeff * (n - r + i)) / i;
  }
  return coeff * Math.pow(0.5, n);
}

/**
 * Lightweight canvas Galton board animation.
 * - Drops amber dots through faint pegs, bouncing left/right at random into bottom bins.
 * - Fades in a smooth normal curve as the pile grows.
 * - Holds 3s after completion, fades out gently, and restarts.
 * - Under prefers-reduced-motion, renders the finished normal curve only.
 * - Pauses automatically when off-screen, hidden via CSS, or when the tab is hidden.
 */
export function GaltonBoard({ variant, className = '' }: GaltonBoardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = variant === 'mobile';
    const rows = isMobile ? 8 : 10;
    const numBins = rows + 1;
    const totalBalls = isMobile ? 54 : 112;
    const spawnIntervalMs = isMobile ? 120 : 68;
    const holdDurationMs = 3000;
    const fadeOutDurationMs = 900;

    // Opacity tuning: faint behind hero text on desktop; slightly clearer in dedicated mobile slot
    const pegAlphaBase = isMobile ? 0.24 : 0.16;
    const binLineAlpha = isMobile ? 0.16 : 0.1;
    const dotAlphaBase = isMobile ? 0.78 : 0.4;
    const curveAlphaMax = isMobile ? 0.85 : 0.56;
    const curveFillAlphaMax = isMobile ? 0.11 : 0.06;

    const meanBin = rows / 2;
    const sigmaBins = Math.sqrt(rows * 0.25);
    const centerPmf = binomialPMF(rows, Math.round(meanBin));

    let width = 0;
    let height = 0;
    let pegStartY = 0;
    let pegSpacingX = 0;
    let pegSpacingY = 0;
    let binTopY = 0;
    let binBottomY = 0;
    let dotRadius = 2.6;
    let stackStepY = 5.6;
    let centerX = 0;
    let leftBinX = 0;

    const reducedMotion = checkPrefersReducedMotion();

    const computeLayout = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (width < 10 || height < 10) return false;

      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      centerX = width * 0.5;

      // Keep the pyramid compact, balanced, and nicely proportioned inside either viewport
      const horizontalBudget = isMobile ? width * 0.92 : Math.min(width * 0.68, 760);
      pegSpacingX = horizontalBudget / (numBins + 0.6);
      pegStartY = isMobile ? height * 0.13 : height * 0.09;
      const pegZoneHeight = isMobile ? height * 0.45 : height * 0.5;
      pegSpacingY = pegZoneHeight / Math.max(1, rows - 1);

      binTopY = pegStartY + (rows - 0.35) * pegSpacingY;
      binBottomY = isMobile ? height - 10 : height - 18;
      leftBinX = centerX - (numBins * pegSpacingX) / 2;

      dotRadius = isMobile ? Math.max(2.1, Math.min(3.1, pegSpacingX * 0.135)) : Math.max(2.4, Math.min(3.6, pegSpacingX * 0.11));

      // Scale vertical stacking so the expected center pile fills ~82% of the bin height cleanly
      const availableBinHeight = Math.max(40, binBottomY - binTopY);
      const expectedPeakCount = totalBalls * centerPmf * 1.18;
      stackStepY = Math.max(dotRadius * 1.25, Math.min(dotRadius * 2.15, availableBinHeight / Math.max(1, expectedPeakCount)));

      return true;
    };

    const drawCurve = (alpha: number) => {
      if (alpha <= 0.005) return;

      const availableBinHeight = Math.max(40, binBottomY - binTopY);
      const expectedPeakCount = totalBalls * centerPmf;
      const curvePeakPx = Math.min(availableBinHeight * 0.92, expectedPeakCount * stackStepY * 1.06);

      const startX = leftBinX;
      const endX = leftBinX + numBins * pegSpacingX;
      const samples = 80;

      ctx.save();
      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const t = i / samples;
        const x = startX + t * (endX - startX);
        const binPos = t * numBins - 0.5;
        const g = gaussianNormalized(binPos, meanBin, sigmaBins);
        const y = binBottomY - g * curvePeakPx;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      // Soft translucent amber fill beneath the normal curve
      ctx.save();
      ctx.lineTo(endX, binBottomY);
      ctx.lineTo(startX, binBottomY);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, binBottomY - curvePeakPx, 0, binBottomY);
      grad.addColorStop(0, `rgba(251, 191, 36, ${curveFillAlphaMax * alpha})`);
      grad.addColorStop(1, 'rgba(249, 115, 22, 0)');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();

      // Smooth normal curve stroke
      ctx.strokeStyle = `rgba(251, 191, 36, ${curveAlphaMax * alpha})`;
      ctx.lineWidth = isMobile ? 1.8 : 2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.restore();
    };

    const drawPegsAndBins = () => {
      // Peg triangle
      ctx.save();
      ctx.fillStyle = `rgba(203, 213, 225, ${pegAlphaBase})`;
      const pegRadius = isMobile ? 1.45 : 1.7;
      for (let r = 0; r < rows; r++) {
        const y = pegStartY + r * pegSpacingY;
        const rowWidth = r * pegSpacingX;
        const rowStartX = centerX - rowWidth / 2;
        for (let c = 0; c <= r; c++) {
          const x = rowStartX + c * pegSpacingX;
          ctx.beginPath();
          ctx.arc(x, y, pegRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Faint vertical bin dividers and baseline
      ctx.strokeStyle = `rgba(148, 163, 184, ${binLineAlpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let b = 0; b <= numBins; b++) {
        const bx = leftBinX + b * pegSpacingX;
        ctx.moveTo(bx, binTopY);
        ctx.lineTo(bx, binBottomY);
      }
      ctx.moveTo(leftBinX, binBottomY);
      ctx.lineTo(leftBinX + numBins * pegSpacingX, binBottomY);
      ctx.stroke();
      ctx.restore();
    };

    // Static reduced-motion view: show the finished normal curve only
    const renderReducedStatic = () => {
      if (!computeLayout()) return;
      ctx.clearRect(0, 0, width, height);
      // Faint baseline beneath the finished curve
      ctx.save();
      ctx.strokeStyle = `rgba(148, 163, 184, ${binLineAlpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(leftBinX, binBottomY);
      ctx.lineTo(leftBinX + numBins * pegSpacingX, binBottomY);
      ctx.stroke();
      ctx.restore();
      drawCurve(1);
    };

    if (reducedMotion) {
      renderReducedStatic();
      const onResizeReduced = () => renderReducedStatic();
      window.addEventListener('resize', onResizeReduced, { passive: true });
      return () => {
        window.removeEventListener('resize', onResizeReduced);
      };
    }

    // Dynamic simulation state
    let rafId: number | null = null;
    let lastTimestamp = 0;
    let isInView = true;
    let isTabVisible = !document.hidden;

    type Phase = 'dropping' | 'holding' | 'fading';
    let phase: Phase = 'dropping';
    let phaseElapsedMs = 0;
    let spawnAccumulatorMs = 0;
    let spawnedCount = 0;
    let landedCount = 0;
    let binCounts: number[] = new Array(numBins).fill(0);
    let activeBalls: FallingBall[] = [];
    // Track per-bin rendered heights so each settled dot stays crisp and lightweight
    let binColors: string[][] = Array.from({ length: numBins }, () => []);

    const resetCycle = () => {
      phase = 'dropping';
      phaseElapsedMs = 0;
      spawnAccumulatorMs = 0;
      spawnedCount = 0;
      landedCount = 0;
      binCounts = new Array(numBins).fill(0);
      activeBalls = [];
      binColors = Array.from({ length: numBins }, () => []);
    };

    const spawnBall = () => {
      const path: number[] = [];
      let rights = 0;
      for (let r = 0; r < rows; r++) {
        const step = Math.random() < 0.5 ? -1 : 1;
        path.push(step);
        if (step === 1) rights++;
      }
      const targetStackIndex = binCounts[rights];
      activeBalls.push({
        path,
        progress: -0.65,
        speed: isMobile ? 4.4 + Math.random() * 1.1 : 5.2 + Math.random() * 1.3,
        binIndex: rights,
        targetStackIndex,
        hue: AMBER_HUES[Math.floor(Math.random() * AMBER_HUES.length)],
      });
      // Reserve slot immediately so simultaneous falling balls don't overlap on landing
      binCounts[rights]++;
      spawnedCount++;
    };

    const getBallPosition = (ball: FallingBall): { x: number; y: number } => {
      if (ball.progress < 0) {
        const t = Math.max(0, ball.progress + 0.65) / 0.65;
        return {
          x: centerX,
          y: pegStartY - 18 + t * 18,
        };
      }

      const clampedRow = Math.min(rows - 0.001, ball.progress);
      const r = Math.floor(clampedRow);
      const f = clampedRow - r;

      let offsetSteps = 0;
      for (let i = 0; i < r; i++) {
        offsetSteps += ball.path[i];
      }
      const startX = centerX + offsetSteps * (pegSpacingX * 0.5);
      const endX = startX + ball.path[r] * (pegSpacingX * 0.5);
      const x = startX + (endX - startX) * f;

      const startY = pegStartY + r * pegSpacingY;
      const endY = startY + pegSpacingY;
      // Slight upward bounce hop right after hitting each peg
      const bounceArc = Math.sin(f * Math.PI) * (pegSpacingY * 0.22);
      const y = startY + (endY - startY) * f - bounceArc;

      return { x, y };
    };

    const renderFrame = (timestamp: number) => {
      if (!isInView || !isTabVisible) {
        rafId = null;
        return;
      }

      if (width < 10 || height < 10) {
        if (!computeLayout()) {
          rafId = null;
          return;
        }
      }

      const rawDt = lastTimestamp ? timestamp - lastTimestamp : 16;
      const dtMs = Math.min(50, Math.max(0, rawDt));
      const dtSec = dtMs / 1000;
      lastTimestamp = timestamp;

      let cycleOpacity = 1;

      if (phase === 'dropping') {
        spawnAccumulatorMs += dtMs;
        while (spawnedCount < totalBalls && spawnAccumulatorMs >= spawnIntervalMs) {
          spawnAccumulatorMs -= spawnIntervalMs;
          spawnBall();
        }

        // Advance active falling dots
        const remaining: FallingBall[] = [];
        for (const ball of activeBalls) {
          ball.progress += ball.speed * dtSec;
          if (ball.progress >= rows) {
            binColors[ball.binIndex].push(ball.hue);
            landedCount++;
          } else {
            remaining.push(ball);
          }
        }
        activeBalls = remaining;

        if (spawnedCount >= totalBalls && activeBalls.length === 0) {
          phase = 'holding';
          phaseElapsedMs = 0;
        }
      } else if (phase === 'holding') {
        phaseElapsedMs += dtMs;
        if (phaseElapsedMs >= holdDurationMs) {
          phase = 'fading';
          phaseElapsedMs = 0;
        }
      } else if (phase === 'fading') {
        phaseElapsedMs += dtMs;
        cycleOpacity = Math.max(0, 1 - phaseElapsedMs / fadeOutDurationMs);
        if (phaseElapsedMs >= fadeOutDurationMs) {
          resetCycle();
        }
      }

      ctx.clearRect(0, 0, width, height);

      // Draw static faint pegs and bins first
      drawPegsAndBins();

      // Draw settled piles inside each bin
      if (cycleOpacity > 0.005) {
        ctx.save();
        ctx.globalAlpha = dotAlphaBase * cycleOpacity;
        const binHalfW = pegSpacingX * 0.5;
        for (let b = 0; b < numBins; b++) {
          const stack = binColors[b];
          if (stack.length === 0) continue;
          const bx = leftBinX + b * pegSpacingX + binHalfW;
          for (let s = 0; s < stack.length; s++) {
            const by = binBottomY - dotRadius - 1 - s * stackStepY;
            if (by < binTopY - pegSpacingY * 0.3) break;
            // Deterministic subtle jitter so the pile looks organically settled
            const jitter = (((b * 13 + s * 7) % 5) - 2) * (pegSpacingX * 0.055);
            ctx.fillStyle = stack[s];
            ctx.beginPath();
            ctx.arc(bx + jitter, by, dotRadius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();

        // Draw active falling dots slightly brighter so motion reads effortlessly
        if (activeBalls.length > 0) {
          ctx.save();
          ctx.globalAlpha = Math.min(0.95, dotAlphaBase * 1.4) * cycleOpacity;
          for (const ball of activeBalls) {
            const pos = getBallPosition(ball);
            ctx.fillStyle = ball.hue;
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, dotRadius, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        // Smoothly fade in normal curve as the pile grows (begins around 20% landed)
        const fillFraction = landedCount / totalBalls;
        const curveProgress = Math.max(0, Math.min(1, (fillFraction - 0.18) / 0.78));
        // Smoothstep easing for a gentle fade-in
        const easedCurve = curveProgress * curveProgress * (3 - 2 * curveProgress);
        drawCurve(easedCurve * cycleOpacity);
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (rafId !== null || !isInView || !isTabVisible) return;
      if (!computeLayout()) return;
      lastTimestamp = 0;
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        if (isInView) startLoop();
        else stopLoop();
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    const onVisibility = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) startLoop();
      else stopLoop();
    };

    const onResize = () => {
      if (computeLayout()) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize, { passive: true });

    if (computeLayout()) {
      startLoop();
    }

    return () => {
      stopLoop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`print-hide pointer-events-none block h-full w-full ${className}`}
    />
  );
}
