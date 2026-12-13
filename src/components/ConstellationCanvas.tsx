import React, { useEffect, useRef } from 'react';

interface ConstellationCanvasProps {
  theme: 'dark' | 'light';
}

interface SnowFlake {
  x: number;
  y: number;
  radius: number;
  depth: number; // 0 = distant speck, 1 = soft near-focus mote
  fallSpeed: number; // px/sec
  swayAmp: number;
  swayFreq: number;
  phase: number;
  baseAlpha: number;
  softBokeh: boolean;
  tintMix: number;
}

function randRange(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function createFlakes(width: number, height: number, count: number): SnowFlake[] {
  const flakes: SnowFlake[] = [];
  for (let i = 0; i < count; i++) {
    const depth = Math.random();
    const isNear = depth >= 0.84;
    const isMid = depth >= 0.38 && depth < 0.84;

    const radius = isNear
      ? randRange(2.3, 3.3)
      : isMid
      ? randRange(1.05, 1.75)
      : randRange(0.6, 1.0);

    const fallSpeed = isNear
      ? randRange(24, 34)
      : isMid
      ? randRange(15, 25)
      : randRange(8, 15);

    const baseAlpha = isNear
      ? randRange(0.14, 0.24)
      : isMid
      ? randRange(0.22, 0.44)
      : randRange(0.12, 0.26);

    flakes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius,
      depth,
      fallSpeed,
      swayAmp: isNear ? randRange(12, 22) : isMid ? randRange(7, 15) : randRange(3, 8),
      swayFreq: randRange(0.32, 0.72),
      phase: Math.random() * Math.PI * 2,
      baseAlpha,
      softBokeh: isNear,
      tintMix: Math.random(),
    });
  }
  return flakes;
}

export const ConstellationCanvas: React.FC<ConstellationCanvasProps> = ({
  theme,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<'dark' | 'light'>(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const getFlakeCount = (w: number) => {
      if (prefersReducedMotion) return 22;
      if (w < 640) return 24;
      if (w < 1024) return 34;
      return 46;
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
    let flakes = createFlakes(width, height, getFlakeCount(width));

    let lastTime = performance.now();
    let elapsed = 0;

    const drawFrame = (dtSec: number, animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';
      const globalWind = Math.sin(elapsed * 0.14) * 6.5 + 3.0;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];

        if (animate) {
          f.y += f.fallSpeed * dtSec;
          const localSway =
            Math.cos(elapsed * f.swayFreq + f.phase) * f.swayAmp * 0.45;
          f.x += (globalWind * (0.35 + f.depth * 0.65) + localSway) * dtSec;

          const pad = f.radius * 3 + 8;
          if (f.y > height + pad) {
            f.y = -pad;
            f.x = Math.random() * width;
          }
          if (f.x > width + pad) {
            f.x = -pad;
          } else if (f.x < -pad) {
            f.x = width + pad;
          }
        }

        const shimmer = 0.84 + 0.16 * Math.sin(elapsed * 1.1 + f.phase * 2.1);

        // Theme-tuned cool winter snow palette (delicate & airy in both dark and light mode)
        let r: number;
        let g: number;
        let b: number;
        let alpha: number;

        if (isDark) {
          r = Math.round(218 + f.tintMix * 24);
          g = Math.round(229 + f.tintMix * 18);
          b = Math.round(244 + f.tintMix * 11);
          alpha = f.baseAlpha * shimmer;
        } else {
          r = Math.round(122 + f.tintMix * 32);
          g = Math.round(140 + f.tintMix * 28);
          b = Math.round(166 + f.tintMix * 26);
          alpha = f.baseAlpha * 0.64 * shimmer;
        }

        if (f.softBokeh) {
          // Soft feathered out-of-focus snow mote for quiet winter depth
          const grad = ctx.createRadialGradient(
            f.x,
            f.y,
            0,
            f.x,
            f.y,
            f.radius * 1.45
          );
          grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(4)})`);
          grad.addColorStop(
            0.55,
            `rgba(${r}, ${g}, ${b}, ${(alpha * 0.42).toFixed(4)})`
          );
          grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius * 1.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(4)})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const handleResize = () => {
      if (!canvas) return;
      const prevW = width;
      const prevH = height;
      setupCanvas();
      const targetCount = getFlakeCount(width);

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
      return () => {
        window.removeEventListener('resize', handleResize);
      };
    }

    const tick = (now: number) => {
      const dtSec = Math.min(0.05, Math.max(0.004, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dtSec;

      drawFrame(dtSec, true);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Re-draw static reduced-motion frost specks cleanly on theme change
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) return;
    window.dispatchEvent(new Event('resize'));
  }, [theme]);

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
        {/* Fine Micro-Fiber Paper Tooth Overlay for Light Paper */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.22] mix-blend-multiply">
          <filter id="fine-paper-grain-light">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="4"
              stitchTiles="stitch"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.96
                      0 0 0 0 0.96
                      0 0 0 0 0.96
                      0 0 0 0.35 0"
            />
          </filter>
          <rect
            width="100%"
            height="100%"
            filter="url(#fine-paper-grain-light)"
          />
        </svg>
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
        {/* Fine Micro-Fiber Paper Tooth Overlay for Matte Black Cardstock Paper */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.18] mix-blend-screen">
          <filter id="fine-paper-grain-dark">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="4"
              stitchTiles="stitch"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.14
                      0 0 0 0 0.14
                      0 0 0 0 0.15
                      0 0 0 0.32 0"
            />
          </filter>
          <rect
            width="100%"
            height="100%"
            filter="url(#fine-paper-grain-dark)"
          />
        </svg>
      </div>

      {/* Whisper-Soft Drifting Winter Micro-Snowflakes Canvas (Homepage only) */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};
