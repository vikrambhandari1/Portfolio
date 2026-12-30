import React, { useEffect, useMemo, useRef } from 'react';

interface ConstellationCanvasProps {
  theme: 'dark' | 'light';
}

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number; // 0 = distant soft mote, 1 = closer warm glow
  swayAmpX: number;
  swayAmpY: number;
  swayFreqX: number;
  swayFreqY: number;
  phase: number;
  cycleDuration: number; // seconds per appear/fade/rest cycle
  cycleOffset: number; // staggered start offset in seconds
  peakAlpha: number;
  tone: 0 | 1; // 0 = warm honey-gold, 1 = soft chartreuse-gold
  lastCycleIndex: number;
}

function randRange(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function randomFireflyY(height: number): number {
  // Slightly favor the mid-to-lower meadow horizon while keeping the whole viewport alive
  const r = Math.random();
  return height * (0.1 + Math.pow(r, 0.82) * 0.84);
}

function createFireflies(width: number, height: number, count: number): Firefly[] {
  const flies: Firefly[] = [];
  for (let i = 0; i < count; i++) {
    const depth = Math.random();
    const isNear = depth >= 0.78;
    const isMid = depth >= 0.36 && depth < 0.78;

    const radius = isNear
      ? randRange(3.2, 4.8)
      : isMid
      ? randRange(2.2, 3.3)
      : randRange(1.4, 2.2);

    const cycleDuration = randRange(7.5, 16.5);
    const peakAlpha = isNear
      ? randRange(0.42, 0.68)
      : isMid
      ? randRange(0.32, 0.56)
      : randRange(0.18, 0.38);

    flies.push({
      x: Math.random() * width,
      y: randomFireflyY(height),
      vx: randRange(-6.5, 6.5) * (0.55 + depth * 0.55),
      vy: randRange(-5.5, 1.5) * (0.5 + depth * 0.5), // subtle upward float tendency
      radius,
      depth,
      swayAmpX: isNear ? randRange(12, 22) : randRange(6, 15),
      swayAmpY: isNear ? randRange(9, 17) : randRange(5, 12),
      swayFreqX: randRange(0.24, 0.52),
      swayFreqY: randRange(0.2, 0.46),
      phase: Math.random() * Math.PI * 2,
      cycleDuration,
      cycleOffset: Math.random() * cycleDuration,
      peakAlpha,
      tone: Math.random() < 0.58 ? 1 : 0,
      lastCycleIndex: 0,
    });
  }
  return flies;
}

// Smooth organic firefly glow envelope: quiet dark pause → gentle fade in → soft linger → gentle fade out
function getFireflyVisibility(elapsed: number, f: Firefly): { alpha: number; cycleIndex: number } {
  const raw = (elapsed + f.cycleOffset) / f.cycleDuration;
  const cycleIndex = Math.floor(raw);
  const t = raw - cycleIndex; // 0..1

  // Active glow spans t in [0.06, 0.72]; remaining ~34% is a calm unlit pause
  if (t <= 0.06 || t >= 0.72) {
    return { alpha: 0, cycleIndex };
  }

  const fadeIn = smoothstep(0.06, 0.28, t);
  const fadeOut = 1 - smoothstep(0.46, 0.72, t);
  const shimmer = 0.9 + 0.1 * Math.sin(elapsed * 2.2 + f.phase * 3.1);

  return { alpha: fadeIn * fadeOut * shimmer, cycleIndex };
}

// Pre-bake soft radial glow sprites once so drawFrame runs with zero per-frame allocations
function createFireflySprite(
  coreRgb: [number, number, number],
  haloRgb: [number, number, number],
  isLight: boolean
): HTMLCanvasElement {
  const size = 64;
  const half = size * 0.5;
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const sctx = sprite.getContext('2d');
  if (sctx) {
    const grad = sctx.createRadialGradient(half, half, 0, half, half, half);
    if (isLight) {
      grad.addColorStop(0, `rgba(${coreRgb[0]}, ${coreRgb[1]}, ${coreRgb[2]}, 0.95)`);
      grad.addColorStop(0.18, `rgba(${haloRgb[0]}, ${haloRgb[1]}, ${haloRgb[2]}, 0.55)`);
      grad.addColorStop(0.48, `rgba(${haloRgb[0]}, ${haloRgb[1]}, ${haloRgb[2]}, 0.16)`);
      grad.addColorStop(1, `rgba(${haloRgb[0]}, ${haloRgb[1]}, ${haloRgb[2]}, 0)`);
    } else {
      grad.addColorStop(0, `rgba(${coreRgb[0]}, ${coreRgb[1]}, ${coreRgb[2]}, 1)`);
      grad.addColorStop(0.16, `rgba(${coreRgb[0]}, ${coreRgb[1]}, ${coreRgb[2]}, 0.72)`);
      grad.addColorStop(0.4, `rgba(${haloRgb[0]}, ${haloRgb[1]}, ${haloRgb[2]}, 0.22)`);
      grad.addColorStop(0.72, `rgba(${haloRgb[0]}, ${haloRgb[1]}, ${haloRgb[2]}, 0.05)`);
      grad.addColorStop(1, `rgba(${haloRgb[0]}, ${haloRgb[1]}, ${haloRgb[2]}, 0)`);
    }
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, size, size);
  }
  return sprite;
}

// Generate lightweight 128x128 seamless micro-fiber grain PNG tiles once
let cachedLightGrainUrl: string | null = null;
let cachedDarkGrainUrl: string | null = null;

function getPaperGrainTile(mode: 'light' | 'dark'): string {
  if (mode === 'light' && cachedLightGrainUrl) return cachedLightGrainUrl;
  if (mode === 'dark' && cachedDarkGrainUrl) return cachedDarkGrainUrl;
  if (typeof document === 'undefined') return '';

  const size = 128;
  const tile = document.createElement('canvas');
  tile.width = size;
  tile.height = size;
  const tctx = tile.getContext('2d');
  if (!tctx) return '';

  const img = tctx.createImageData(size, size);
  const data = img.data;
  const isLight = mode === 'light';

  let seed = isLight ? 13379 : 49157;
  for (let i = 0; i < data.length; i += 4) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const n = (seed >>> 24) / 255;
    if (isLight) {
      data[i] = 245;
      data[i + 1] = 245;
      data[i + 2] = 245;
      data[i + 3] = Math.round(n * 90);
    } else {
      data[i] = 36;
      data[i + 1] = 36;
      data[i + 2] = 38;
      data[i + 3] = Math.round(n * 82);
    }
  }
  tctx.putImageData(img, 0, 0);
  const url = tile.toDataURL('image/png');
  if (isLight) {
    cachedLightGrainUrl = url;
  } else {
    cachedDarkGrainUrl = url;
  }
  return url;
}

export const ConstellationCanvas: React.FC<ConstellationCanvasProps> = React.memo(
  ({ theme }) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const themeRef = useRef<'dark' | 'light'>(theme);
    const redrawStaticRef = useRef<(() => void) | null>(null);

    const lightGrainUrl = useMemo(() => getPaperGrainTile('light'), []);
    const darkGrainUrl = useMemo(() => getPaperGrainTile('dark'), []);

    useEffect(() => {
      themeRef.current = theme;
      redrawStaticRef.current?.();
    }, [theme]);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      // Dark mode: soft bioluminescent chartreuse-gold & warm honey-gold
      const darkChartreuseSprite = createFireflySprite([248, 246, 178], [214, 226, 108], false);
      const darkHoneySprite = createFireflySprite([255, 232, 162], [235, 194, 92], false);
      // Light mode: delicate sunlit amber/gold motes that stay quiet on warm paper
      const lightChartreuseSprite = createFireflySprite([186, 166, 56], [208, 194, 86], true);
      const lightHoneySprite = createFireflySprite([198, 148, 52], [218, 176, 78], true);

      let rafId = 0;
      let width = window.innerWidth;
      let height = window.innerHeight;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);

      // Calm, sparse density so the fireflies feel peaceful and intentional
      const getFireflyCount = (w: number, h: number) => {
        if (prefersReducedMotion) return 14;
        const areaBased = Math.round((w * h) / 28000);
        if (w < 640) return Math.max(14, Math.min(22, areaBased));
        if (w < 1024) return Math.max(22, Math.min(32, areaBased));
        return Math.max(28, Math.min(44, areaBased));
      };

      const setupCanvas = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      setupCanvas();
      let fireflies = createFireflies(width, height, getFireflyCount(width, height));

      let lastTime = performance.now();
      let elapsed = 0;

      const drawFrame = (dtSec: number, animate: boolean) => {
        ctx.clearRect(0, 0, width, height);

        const isDark = themeRef.current === 'dark';
        const alphaScale = isDark ? 1 : 0.48;
        ctx.globalCompositeOperation = isDark ? 'lighter' : 'source-over';

        for (let i = 0; i < fireflies.length; i++) {
          const f = fireflies[i];

          if (animate) {
            const wanderX = Math.sin(elapsed * f.swayFreqX + f.phase) * f.swayAmpX * 0.25;
            const wanderY = Math.cos(elapsed * f.swayFreqY + f.phase * 1.3) * f.swayAmpY * 0.25;
            f.x += (f.vx + wanderX) * dtSec;
            f.y += (f.vy + wanderY) * dtSec;

            const pad = 42;
            if (f.x > width + pad) f.x = -pad;
            else if (f.x < -pad) f.x = width + pad;
            if (f.y < -pad) f.y = height + pad;
            else if (f.y > height + pad) f.y = -pad;
          }

          const { alpha: glowEnv, cycleIndex } = animate
            ? getFireflyVisibility(elapsed, f)
            : { alpha: 0.42 + 0.38 * Math.sin(f.phase), cycleIndex: f.lastCycleIndex };

          // While completely dark between pulses, quietly relocate so lights emerge organically across the scene
          if (animate && cycleIndex !== f.lastCycleIndex) {
            f.lastCycleIndex = cycleIndex;
            f.x = Math.random() * width;
            f.y = randomFireflyY(height);
            f.vx = randRange(-6.5, 6.5) * (0.55 + f.depth * 0.55);
            f.vy = randRange(-5.5, 1.5) * (0.5 + f.depth * 0.5);
          }

          if (glowEnv <= 0.004) continue;

          ctx.globalAlpha = f.peakAlpha * alphaScale * glowEnv;

          const sprite = isDark
            ? f.tone === 1
              ? darkChartreuseSprite
              : darkHoneySprite
            : f.tone === 1
            ? lightChartreuseSprite
            : lightHoneySprite;

          // Subtle breathing halo scale as the firefly brightens and dims
          const pulseScale = 0.78 + 0.36 * glowEnv;
          const drawRadius = f.radius * 3.1 * pulseScale;
          const drawSize = drawRadius * 2;
          ctx.drawImage(sprite, f.x - drawRadius, f.y - drawRadius, drawSize, drawSize);
        }

        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
      };

      const handleResize = () => {
        if (!canvas) return;
        const prevW = width;
        const prevH = height;
        setupCanvas();
        const targetCount = getFireflyCount(width, height);

        const sx = prevW > 0 ? width / prevW : 1;
        const sy = prevH > 0 ? height / prevH : 1;
        for (let i = 0; i < fireflies.length; i++) {
          fireflies[i].x *= sx;
          fireflies[i].y *= sy;
        }

        if (fireflies.length < targetCount) {
          fireflies = fireflies.concat(
            createFireflies(width, height, targetCount - fireflies.length)
          );
        } else if (fireflies.length > targetCount) {
          fireflies.length = targetCount;
        }

        if (prefersReducedMotion) {
          drawFrame(0, false);
        }
      };

      window.addEventListener('resize', handleResize, { passive: true });

      if (prefersReducedMotion) {
        drawFrame(0, false);
        redrawStaticRef.current = () => drawFrame(0, false);
        return () => {
          redrawStaticRef.current = null;
          window.removeEventListener('resize', handleResize);
        };
      }

      const tick = (now: number) => {
        if (document.hidden) {
          rafId = 0;
          return;
        }
        const dtSec = Math.min(0.05, Math.max(0.004, (now - lastTime) / 1000));
        lastTime = now;
        elapsed += dtSec;

        drawFrame(dtSec, true);
        rafId = requestAnimationFrame(tick);
      };

      const handleVisibilityChange = () => {
        if (document.hidden) {
          if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        } else if (!rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      };

      document.addEventListener('visibilitychange', handleVisibilityChange);
      if (!document.hidden) {
        rafId = requestAnimationFrame(tick);
      }

      return () => {
        redrawStaticRef.current = null;
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener('resize', handleResize);
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      };
    }, []);

    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      >
        {/* Light Mode: Tactile Paper + Soft Warm Meadow Mist */}
        <div
          className={`absolute inset-0 will-change-[opacity] ${
            theme === 'light' ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className="absolute inset-0 bg-[#F6F6F6]"
            style={{
              backgroundImage: "url('/assets/aistudio/paper_texture_seamless.png')",
              backgroundRepeat: 'repeat',
              backgroundSize: '640px 640px',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 85% 52% at 50% 108%, rgba(162, 194, 152, 0.14) 0%, rgba(212, 224, 192, 0.06) 46%, rgba(246, 246, 246, 0) 78%), linear-gradient(180deg, rgba(246, 246, 246, 0) 0%, rgba(232, 238, 222, 0.08) 100%)',
            }}
          />
          {lightGrainUrl && (
            <div
              className="absolute inset-0 opacity-[0.22] mix-blend-multiply"
              style={{
                backgroundImage: `url('${lightGrainUrl}')`,
                backgroundRepeat: 'repeat',
                backgroundSize: '128px 128px',
              }}
            />
          )}
        </div>

        {/* Dark Mode: Matte Black Cardstock + Subtle Meadow Twilight Wash */}
        <div
          className={`absolute inset-0 will-change-[opacity] ${
            theme === 'dark' ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className="absolute inset-0 bg-[#0F0F10]"
            style={{
              backgroundImage:
                "url('/assets/aistudio/paper_texture_dark_seamless.png')",
              backgroundRepeat: 'repeat',
              backgroundSize: '640px 640px',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 84% 52% at 50% 106%, rgba(72, 118, 94, 0.085) 0%, rgba(44, 78, 72, 0.032) 48%, rgba(15, 15, 16, 0) 80%), linear-gradient(180deg, rgba(15, 15, 16, 0) 0%, rgba(32, 58, 52, 0.035) 100%)',
            }}
          />
          {darkGrainUrl && (
            <div
              className="absolute inset-0 opacity-[0.18] mix-blend-screen"
              style={{
                backgroundImage: `url('${darkGrainUrl}')`,
                backgroundRepeat: 'repeat',
                backgroundSize: '128px 128px',
              }}
            />
          )}
        </div>

        {/* Subtle Gently Appearing & Disappearing Fireflies Canvas (Homepage only) */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      </div>
    );
  }
);
