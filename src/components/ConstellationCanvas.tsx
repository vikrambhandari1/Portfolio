import React, { useEffect, useMemo, useRef } from 'react';

interface ConstellationCanvasProps {
  theme: 'dark' | 'light';
}

interface SnowFlake {
  x: number;
  y: number;
  radius: number;
  depth: number; // 0 = distant pinpoint, 1 = brisk near-focus foreground flake
  fallSpeed: number; // px/sec
  driftBias: number; // subtle per-flake horizontal breeze variance
  swayAmp: number;
  swayFreq: number;
  phase: number;
  baseAlpha: number;
  softBokeh: boolean;
}

function randRange(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function createFlakes(width: number, height: number, count: number): SnowFlake[] {
  const flakes: SnowFlake[] = [];
  for (let i = 0; i < count; i++) {
    const depth = Math.random();
    const isNear = depth >= 0.85;
    const isMid = depth >= 0.44 && depth < 0.85;

    const radius = isNear
      ? randRange(2.1, 3.1)
      : isMid
      ? randRange(1.05, 1.9)
      : randRange(0.55, 1.0);

    // Lively, crisp Starlink-like winter snowfall speed stratified by parallax depth
    const fallSpeed = isNear
      ? randRange(86, 124)
      : isMid
      ? randRange(52, 82)
      : randRange(26, 46);

    const baseAlpha = isNear
      ? randRange(0.26, 0.46)
      : isMid
      ? randRange(0.42, 0.72)
      : randRange(0.2, 0.42);

    flakes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius,
      depth,
      fallSpeed,
      driftBias: randRange(-6, 10),
      swayAmp: isNear ? randRange(14, 26) : isMid ? randRange(9, 17) : randRange(4, 10),
      swayFreq: randRange(0.52, 1.2),
      phase: Math.random() * Math.PI * 2,
      baseAlpha,
      softBokeh: isNear,
    });
  }
  return flakes;
}

// Pre-bake tiny crisp & soft-bokeh snow sprites once so drawFrame runs with zero per-frame allocations
function createSnowSprite(
  r: number,
  g: number,
  b: number,
  soft: boolean
): HTMLCanvasElement {
  const size = soft ? 32 : 16;
  const half = size * 0.5;
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const sctx = sprite.getContext('2d');
  if (sctx) {
    const grad = sctx.createRadialGradient(half, half, 0, half, half, half);
    if (soft) {
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 1)`);
      grad.addColorStop(0.48, `rgba(${r}, ${g}, ${b}, 0.44)`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    } else {
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 1)`);
      grad.addColorStop(0.58, `rgba(${r}, ${g}, ${b}, 0.92)`);
      grad.addColorStop(0.84, `rgba(${r}, ${g}, ${b}, 0.3)`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    }
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, size, size);
  }
  return sprite;
}

// Generate lightweight 128x128 seamless micro-fiber grain PNG tiles once (replaces costly full-viewport SVG feTurbulence filters)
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

  // Deterministic fast LCG PRNG for crisp tactile paper tooth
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

      const darkCrispSprite = createSnowSprite(244, 248, 255, false);
      const darkBokehSprite = createSnowSprite(232, 240, 255, true);
      const lightCrispSprite = createSnowSprite(118, 136, 164, false);
      const lightBokehSprite = createSnowSprite(130, 148, 174, true);

      let rafId = 0;
      let width = window.innerWidth;
      let height = window.innerHeight;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);

      // Area-proportional density tuned to match Starlink's crisp, continuous winter snowfall
      const getFlakeCount = (w: number, h: number) => {
        if (prefersReducedMotion) return 44;
        const areaBased = Math.round((w * h) / 9200);
        if (w < 640) return Math.max(54, Math.min(82, areaBased));
        if (w < 1024) return Math.max(84, Math.min(120, areaBased));
        return Math.max(125, Math.min(175, areaBased));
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
      let flakes = createFlakes(width, height, getFlakeCount(width, height));

      let lastTime = performance.now();
      let elapsed = 0;

      const drawFrame = (dtSec: number, animate: boolean) => {
        ctx.clearRect(0, 0, width, height);

        const isDark = themeRef.current === 'dark';
        const crispSprite = isDark ? darkCrispSprite : lightCrispSprite;
        const bokehSprite = isDark ? darkBokehSprite : lightBokehSprite;
        const alphaScale = isDark ? 1 : 0.7;

        // Gentle prevailing winter breeze with smooth gusts
        const globalWind =
          Math.sin(elapsed * 0.22) * 16 + Math.cos(elapsed * 0.09) * 7 + 12;

        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i];

          if (animate) {
            f.y += f.fallSpeed * dtSec;
            const localSway =
              Math.cos(elapsed * f.swayFreq + f.phase) * f.swayAmp * 0.58;
            f.x +=
              (globalWind * (0.35 + f.depth * 0.72) + f.driftBias + localSway) *
              dtSec;

            const pad = f.radius * 3 + 10;
            if (f.y > height + pad) {
              f.y = -pad - Math.random() * 14;
              f.x = Math.random() * width;
            }
            if (f.x > width + pad) {
              f.x = -pad;
            } else if (f.x < -pad) {
              f.x = width + pad;
            }
          }

          const shimmer = 0.86 + 0.14 * Math.sin(elapsed * 1.35 + f.phase * 2.1);
          ctx.globalAlpha = f.baseAlpha * alphaScale * shimmer;

          const drawRadius = f.softBokeh ? f.radius * 1.5 : f.radius * 1.25;
          const drawSize = drawRadius * 2;
          ctx.drawImage(
            f.softBokeh ? bokehSprite : crispSprite,
            f.x - drawRadius,
            f.y - drawRadius,
            drawSize,
            drawSize
          );
        }

        ctx.globalAlpha = 1;
      };

      const handleResize = () => {
        if (!canvas) return;
        const prevW = width;
        const prevH = height;
        setupCanvas();
        const targetCount = getFlakeCount(width, height);

        // Rescale existing flakes proportionally to prevent sudden pops
        const sx = prevW > 0 ? width / prevW : 1;
        const sy = prevH > 0 ? height / prevH : 1;
        for (let i = 0; i < flakes.length; i++) {
          flakes[i].x *= sx;
          flakes[i].y *= sy;
        }

        if (flakes.length < targetCount) {
          flakes = flakes.concat(
            createFlakes(width, height, targetCount - flakes.length)
          );
        } else if (flakes.length > targetCount) {
          flakes.length = targetCount;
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
        {/* Light Mode: Tactile Paper + Cool Frosted Winter Overcast Tint */}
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
          {/* Whisper-cool frosted zenith mist & delicate perimeter chill */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 85% 54% at 50% -10%, rgba(192, 214, 238, 0.30) 0%, rgba(212, 226, 242, 0.12) 48%, rgba(246, 246, 246, 0) 78%), linear-gradient(180deg, rgba(206, 222, 240, 0.14) 0%, rgba(246, 246, 246, 0) 34%, rgba(208, 222, 238, 0.09) 100%)',
            }}
          />
          {/* Lightweight pre-baked micro-fiber paper tooth overlay */}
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

        {/* Dark Mode: Matte Black Cardstock + Subtle Winter Night Frosted Wash */}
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
          {/* Whisper-cool winter-night frosted horizon wash */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 84% 52% at 50% -10%, rgba(182, 210, 240, 0.075) 0%, rgba(154, 182, 216, 0.028) 48%, rgba(15, 15, 16, 0) 80%), linear-gradient(180deg, rgba(186, 212, 242, 0.032) 0%, rgba(15, 15, 16, 0) 36%, rgba(164, 192, 224, 0.028) 100%)',
            }}
          />
          {/* Lightweight pre-baked micro-fiber cardstock tooth overlay */}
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

        {/* Whisper-Soft Drifting Winter Micro-Snowflakes Canvas (Homepage only) */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      </div>
    );
  }
);
