import React, { useEffect, useRef } from 'react';

interface ConstellationCanvasProps {
  theme: 'dark' | 'light';
}

interface FieldDot {
  baseX: number;
  baseY: number;
  ox: number;
  oy: number;
  scale: number;
  seed: number;
  colorMix: number;
}

// Fast smoothstep helper matching GLSL smoothstep(edge0, edge1, x)
function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

// Lightweight deterministic 2D value noise (returns -1..1)
function hash2(ix: number, iy: number): number {
  const n = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function noise2D(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;

  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);

  const val = a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  return val * 2 - 1;
}

// Bridson's fast Poisson-disk sampling for an organic, even dot field (no grid lines, no clumping)
function generatePoissonDots(
  width: number,
  height: number,
  minDist: number,
  maxPoints: number
): FieldDot[] {
  const cellSize = minDist / Math.SQRT2;
  const cols = Math.ceil(width / cellSize);
  const rows = Math.ceil(height / cellSize);
  const grid = new Int32Array(cols * rows).fill(-1);

  const points: FieldDot[] = [];
  const active: number[] = [];
  const pad = 16;

  const addPoint = (x: number, y: number) => {
    const idx = points.length;
    points.push({
      baseX: x,
      baseY: y,
      ox: 0,
      oy: 0,
      scale: 0.15,
      seed: Math.random(),
      colorMix: Math.random(),
    });
    const gx = Math.floor(x / cellSize);
    const gy = Math.floor(y / cellSize);
    if (gx >= 0 && gx < cols && gy >= 0 && gy < rows) {
      grid[gy * cols + gx] = idx;
    }
    active.push(idx);
  };

  addPoint(width * 0.5, height * 0.5);

  const k = 16;
  const minDistSq = minDist * minDist;

  while (active.length > 0 && points.length < maxPoints) {
    const randIndex = Math.floor(Math.random() * active.length);
    const p = points[active[randIndex]];
    let found = false;

    for (let tries = 0; tries < k; tries++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = minDist * (1 + Math.random());
      const nx = p.baseX + Math.cos(angle) * dist;
      const ny = p.baseY + Math.sin(angle) * dist;

      if (nx < -pad || nx > width + pad || ny < -pad || ny > height + pad) {
        continue;
      }

      const gx = Math.floor(nx / cellSize);
      const gy = Math.floor(ny / cellSize);
      let ok = true;

      for (let oy = -2; oy <= 2 && ok; oy++) {
        const cy = gy + oy;
        if (cy < 0 || cy >= rows) continue;
        for (let ox = -2; ox <= 2; ox++) {
          const cx = gx + ox;
          if (cx < 0 || cx >= cols) continue;
          const neighborIdx = grid[cy * cols + cx];
          if (neighborIdx !== -1) {
            const np = points[neighborIdx];
            const dx = nx - np.baseX;
            const dy = ny - np.baseY;
            if (dx * dx + dy * dy < minDistSq) {
              ok = false;
              break;
            }
          }
        }
      }

      if (ok) {
        addPoint(nx, ny);
        found = true;
        break;
      }
    }

    if (!found) {
      active[randIndex] = active[active.length - 1];
      active.pop();
    }
  }

  return points;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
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

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const setupCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setupCanvasSize();

    const buildDots = (w: number, h: number): FieldDot[] => {
      const isCompact = w < 768;
      const minDist = prefersReducedMotion ? 36 : isCompact ? 30 : 25;
      const maxPoints = prefersReducedMotion ? 600 : isCompact ? 800 : 1850;
      return generatePoissonDots(w, h, minDist, maxPoints);
    };

    let dots = buildDots(width, height);

    const pointer = {
      targetX: width * 0.5,
      targetY: height * 0.5,
      ringX: width * 0.5,
      ringY: height * 0.5,
      active: false,
      activity: 0, // Smooth 0..1 cursor engagement level
    };

    const handleResize = () => {
      if (!canvas) return;
      setupCanvasSize();
      dots = buildDots(width, height);
      if (!pointer.active) {
        pointer.targetX = width * 0.5;
        pointer.targetY = height * 0.5;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    let lastTime = performance.now();
    let elapsed = 0;

    // Subtle monochrome + whisper cool-slate palette for both dark & light modes
    const darkPalette = {
      c1: [142, 150, 166], // muted silver-slate
      c2: [212, 218, 232], // airy starlight silver
      c3: [138, 166, 224], // whisper cool indigo-blue highlight
    };

    const lightPalette = {
      c1: [150, 156, 168], // soft pewter
      c2: [84, 92, 108],   // crisp graphite ink
      c3: [86, 112, 162],  // whisper slate-blue highlight
    };

    const render = (now: number) => {
      const dt = Math.min(2, Math.max(0.4, (now - lastTime) / 16.667));
      lastTime = now;
      elapsed += (prefersReducedMotion ? 0.004 : 0.016) * dt;

      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';
      const palette = isDark ? darkPalette : lightPalette;

      // Smoothly transition pointer engagement
      const targetActivity = pointer.active ? 1 : 0;
      pointer.activity +=
        (targetActivity - pointer.activity) * (1 - Math.pow(1 - 0.08, dt));

      // Gentle ambient idle drift when pointer is outside viewport
      const idleX =
        width * 0.5 +
        Math.sin(elapsed * 0.34) * width * 0.14 +
        noise2D(elapsed * 0.22, 12.4) * 55;
      const idleY =
        height * 0.5 +
        Math.cos(elapsed * 0.27) * height * 0.12 +
        noise2D(41.7, elapsed * 0.22) * 45;

      // Subtle organic micro-wander around the pointer so the ring breathes even when cursor rests
      const microDriftX = noise2D(elapsed * 0.45 + 9.2, 3.1) * 18;
      const microDriftY = noise2D(17.8, elapsed * 0.45 + 4.7) * 18;

      const destX = lerp(idleX, pointer.targetX + microDriftX, pointer.activity);
      const destY = lerp(idleY, pointer.targetY + microDriftY, pointer.activity);

      // Velvety magnetic follow behind cursor
      const followRate = pointer.active ? 0.14 : 0.04;
      const follow = 1 - Math.pow(1 - followRate, dt);
      pointer.ringX += (destX - pointer.ringX) * follow;
      pointer.ringY += (destY - pointer.ringY) * follow;

      // Expansive Antigravity ring geometry spanning ~45-50% of the screen
      const minDim = Math.min(width, height);
      const baseRingRadius = Math.max(
        180,
        Math.min(width * 0.27, height * 0.38)
      );
      const ringRadius =
        baseRingRadius + Math.sin(elapsed * 0.85) * (baseRingRadius * 0.04);
      const ringWidth = ringRadius * 0.58;
      const ringWidth2 = ringRadius * 0.24;
      const ringDisplacement = ringRadius * (isDark ? 0.09 : 0.085);

      const timeHalf = elapsed * 0.5;
      const dispDecay = Math.pow(0.84, dt);
      const scaleRate = 1 - Math.pow(1 - 0.18, dt);

      ctx.lineCap = 'round';

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        const bx = dot.baseX;
        const by = dot.baseY;

        // Normalized coordinates for smooth spatial noise
        const nx = bx / minDim;
        const ny = by / minDim;

        // Weightless ambient floating drift
        const floatNoiseX = noise2D(nx * 2.1 + 8.4, ny * 2.1 + timeHalf * 0.35);
        const floatNoiseY = noise2D(nx * 2.1 + 50.9, ny * 2.1 + timeHalf * 0.35);
        const driftX =
          floatNoiseX * 8.5 + Math.sin(nx * 8.5 + elapsed * 1.05) * 2.4;
        const driftY =
          floatNoiseY * 8.5 + Math.cos(ny * 8.5 + elapsed * 0.88) * 2.4;

        const currX = bx + driftX;
        const currY = by + driftY;

        const dx = currX - pointer.ringX;
        const dy = currY - pointer.ringY;
        const dist = Math.hypot(dx, dy);

        // Organic wobble scaled to the expansive ring radius
        const edgeWobble = noise2D(nx * 1.5 + 18.4, ny * 1.5 + timeHalf * 0.5);
        const distWarped = dist + edgeWobble * (ringRadius * 0.14);

        // Dual ring bands (wide outer swell + sweeping crest) matching antigravity.google
        const outerBand =
          smoothstep(ringRadius - ringWidth * 1.75, ringRadius, dist) -
          smoothstep(ringRadius, ringRadius + ringWidth, distWarped);

        const crestBand =
          smoothstep(ringRadius - ringWidth2 * 1.9, ringRadius, dist) -
          smoothstep(ringRadius, ringRadius + ringWidth2, distWarped);

        const innerAura = smoothstep(ringRadius + ringWidth2, ringRadius * 0.2, dist);

        const tOuter = outerBand * outerBand;
        const tCrest = crestBand * crestBand * crestBand;

        // Ambient breathing ripples across the full field
        const ambientWave =
          (noise2D(nx * 2.2 + 31.2, ny * 2.2 + timeHalf * 0.42) + 1) * 0.5;
        const ambientScale = 0.13 + ambientWave * ambientWave * 0.2;

        // Combine ambient field with expansive cursor ring energy
        const ringBoost = 0.6 + pointer.activity * 0.4;
        const ringEnergy =
          (tOuter * 0.52 + tCrest * 1.15 + innerAura * 0.15) * ringBoost;

        const targetScale = Math.min(1.15, ambientScale + ringEnergy);
        dot.scale += (targetScale - dot.scale) * scaleRate;

        // Gentle radial ripple displacement along the ring crest (damps smoothly back)
        dot.ox *= dispDecay;
        dot.oy *= dispDecay;
        if (dist > 1 && tCrest > 0.005) {
          const push = Math.pow(tCrest, 0.7) * ringDisplacement * ringBoost;
          dot.ox += ((dx / dist) * push - dot.ox) * 0.24 * dt;
          dot.oy += ((dy / dist) * push - dot.oy) * 0.24 * dt;
        }

        const drawX = currX + dot.ox;
        const drawY = currY + dot.oy;

        const s = dot.scale;
        if (s < 0.08) continue;

        // Subtle opacity curve tailored for dark & light modes
        const visibility = smoothstep(0.08, 0.28, s);
        const energyNorm = Math.min(1, Math.max(0, (s - 0.2) / 0.85));
        const alpha = isDark
          ? (0.07 + energyNorm * 0.34) * visibility
          : (0.07 + energyNorm * 0.32) * visibility;

        if (alpha < 0.01) continue;

        // Slow spatial color noise blending monochrome tones with a whisper of cool slate-blue
        const cNoise =
          (noise2D(nx * 1.9 + 74.6, ny * 1.9 + timeHalf * 0.4) + 1) * 0.5;
        const progress = smoothstep(0.1, 0.85, cNoise * 0.65 + energyNorm * 0.35);

        let r: number;
        let g: number;
        let b: number;
        if (progress < 0.72) {
          const k = progress / 0.72;
          r = lerp(palette.c1[0], palette.c2[0], k);
          g = lerp(palette.c1[1], palette.c2[1], k);
          b = lerp(palette.c1[2], palette.c2[2], k);
        } else {
          const k = (progress - 0.72) / 0.28;
          r = lerp(palette.c2[0], palette.c3[0], k);
          g = lerp(palette.c2[1], palette.c3[1], k);
          b = lerp(palette.c2[2], palette.c3[2], k);
        }

        // Radial orientation toward/away from ring center + subtle organic angle sway
        const angleSway =
          noise2D(nx * 5.5 + 18.4, ny * 5.5 + elapsed * 0.45) * 0.42;
        const angle = Math.atan2(drawY - pointer.ringY, drawX - pointer.ringX) + angleSway;

        // Morph from crisp micro-dot at ambient scale to oriented rounded capsule along the ring
        const thickness = 1.05 + energyNorm * 1.05 + dot.seed * 0.25;
        const halfLen = energyNorm * (1.85 + dot.seed * 0.7);

        ctx.strokeStyle = `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${alpha.toFixed(4)})`;
        ctx.lineWidth = thickness;

        if (halfLen < 0.35) {
          // Tiny crisp dot when resting in ambient field
          ctx.fillStyle = ctx.strokeStyle;
          ctx.beginPath();
          ctx.arc(drawX, drawY, thickness * 0.55, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Oriented Antigravity micro-capsule/dash aligned radially around the ring
          const cosA = Math.cos(angle) * halfLen;
          const sinA = Math.sin(angle) * halfLen;
          ctx.beginPath();
          ctx.moveTo(drawX - cosA, drawY - sinA);
          ctx.lineTo(drawX + cosA, drawY + sinA);
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* Tactile Paper Color & Grain Texture — both layers stay pre-mounted for zero-stutter theme switches */}
      <div
        className={`absolute inset-0 will-change-[opacity] ${
          theme === 'light' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#F6F6F6]"
          style={{
            backgroundImage:
              "url('/assets/aistudio/paper_texture_seamless.png'), url('/assets/aistudio/Screenshot_2026-11-03_at_3.19.17_PM_6c645848.png')",
            backgroundRepeat: 'repeat',
            backgroundSize: '640px 640px',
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

      {/* Interactive Antigravity-Inspired Organic Dots Field Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};
