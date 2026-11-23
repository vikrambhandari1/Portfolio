import React, { useEffect, useRef } from 'react';

interface MeadowFooterCanvasProps {
  theme: 'dark' | 'light';
}

interface GrassBlade {
  xNorm: number; // 0..1 across viewport width
  yOffset: number; // vertical offset along hillside depth
  height: number;
  thickness: number;
  baseLean: number;
  stiffness: number;
  phase: number;
  layer: 0 | 1 | 2 | 3; // 0: far bg, 1: mid-bg, 2: sharp hero mid, 3: soft foreground bokeh
  lumShift: number; // -1..1 variation
  hasFlower: boolean;
  flowerScale: number;
  flowerBokeh: boolean; // true = soft out-of-focus bokeh blossom, false = crisp 5-petal wildflower
}

interface WindMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  isBokeh: boolean;
}

export const MeadowFooterCanvas: React.FC<MeadowFooterCanvasProps> = ({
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

    let animationFrameId: number;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = Math.min(220, Math.max(155, Math.floor(window.innerHeight * 0.23)));

    const setupSize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = Math.min(220, Math.max(155, Math.floor(window.innerHeight * 0.23)));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setupSize();

    // Gentle hillside contour (rises slightly from left to right like the reference video)
    const getHillBaseline = (xNorm: number, h: number): number => {
      const slope = Math.sin(xNorm * Math.PI * 0.85 - 0.25) * 18;
      const swell = Math.cos((xNorm - 0.68) * Math.PI * 1.7) * 10;
      return h + 14 - slope - swell;
    };

    const createBlades = (w: number): GrassBlade[] => {
      // Scale blade density smoothly with viewport width
      const count = Math.min(1350, Math.max(650, Math.floor(w * 0.92)));
      const list: GrassBlade[] = [];

      for (let i = 0; i < count; i++) {
        const r = Math.random();
        let layer: 0 | 1 | 2 | 3;
        if (r < 0.28) layer = 0;
        else if (r < 0.68) layer = 1;
        else if (r < 0.92) layer = 2;
        else layer = 3;

        const xNorm = Math.random();
        const depthSpread =
          layer === 0
            ? -18 + Math.random() * 14
            : layer === 1
            ? -8 + Math.random() * 16
            : layer === 2
            ? 2 + Math.random() * 18
            : 12 + Math.random() * 16;

        const baseH =
          layer === 0
            ? 46 + Math.random() * 44
            : layer === 1
            ? 56 + Math.random() * 56
            : layer === 2
            ? 64 + Math.random() * 66
            : 70 + Math.random() * 64;

        // Higher flower probability in mid/foreground clusters like the wildflower patches in the video
        const patchFactor =
          0.5 +
          0.5 * Math.sin(xNorm * 11.0 + 0.8) * Math.cos(xNorm * 5.3 - 0.4);
        const flowerChance =
          layer === 2
            ? 0.085 + patchFactor * 0.09
            : layer === 3
            ? 0.16 + patchFactor * 0.12
            : layer === 1
            ? 0.035
            : 0.015;

        const hasFlower = Math.random() < flowerChance;
        const flowerBokeh =
          layer === 3 || (layer === 0 && Math.random() < 0.85) || Math.random() < 0.38;

        list.push({
          xNorm,
          yOffset: depthSpread,
          height: baseH,
          thickness:
            layer === 0
              ? 0.7 + Math.random() * 0.45
              : layer === 1
              ? 0.85 + Math.random() * 0.55
              : layer === 2
              ? 1.0 + Math.random() * 0.65
              : 1.6 + Math.random() * 1.1,
          baseLean: 0.12 + (Math.random() - 0.35) * 0.28,
          stiffness: 0.65 + Math.random() * 0.7,
          phase: Math.random() * Math.PI * 2,
          layer,
          lumShift: (Math.random() - 0.5) * 2,
          hasFlower,
          flowerScale: flowerBokeh
            ? 3.2 + Math.random() * 4.8
            : 2.0 + Math.random() * 1.9,
          flowerBokeh,
        });
      }

      // Sort back-to-front by layer
      list.sort((a, b) => a.layer - b.layer);
      return list;
    };

    const createMotes = (w: number, h: number): WindMote[] => {
      const count = 24;
      const motes: WindMote[] = [];
      for (let i = 0; i < count; i++) {
        const isBokeh = i < 6;
        motes.push({
          x: Math.random() * w,
          y: h * (0.18 + Math.random() * 0.75),
          vx: 0.35 + Math.random() * 0.65,
          vy: -0.08 + (Math.random() - 0.5) * 0.16,
          radius: isBokeh ? 5.5 + Math.random() * 6.5 : 1.1 + Math.random() * 1.8,
          alpha: isBokeh ? 0.05 + Math.random() * 0.07 : 0.16 + Math.random() * 0.28,
          phase: Math.random() * Math.PI * 2,
          isBokeh,
        });
      }
      return motes;
    };

    let blades = createBlades(width);
    let motes = createMotes(width, height);

    const mouse = {
      x: -9999,
      y: -9999,
      vx: 0,
      lastX: -9999,
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (mouse.lastX > -1000) {
        mouse.vx = Math.max(-28, Math.min(28, (e.clientX - mouse.lastX) * 0.45));
      }
      mouse.lastX = e.clientX;
      mouse.x = e.clientX;
      mouse.y = e.clientY - (window.innerHeight - height);
    };

    const handleResize = () => {
      setupSize();
      blades = createBlades(width);
      motes = createMotes(width, height);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const startTime = performance.now();

    // Synthesize wind gust field at horizontal coordinate x and time t (seconds)
    const sampleWindField = (x: number, t: number, phase: number, stiffness: number) => {
      // Base prevailing breeze sweeping left -> right (like the reference video)
      const prevailing = 0.26;

      // Primary rolling wave packet traveling across the hillside
      const wave1 = Math.sin(x * 0.0042 - t * 2.25 + Math.sin(t * 0.65) * 0.8);
      // Secondary slower swell
      const wave2 = Math.sin(x * 0.0019 - t * 1.35 + 1.7);
      // Traveling gust envelope (creates distinct dramatic wind gusts like the video)
      const gustEnvelope = Math.pow(
        Math.max(0, 0.52 + 0.48 * Math.sin(x * 0.0026 - t * 1.75)),
        2.1
      );

      // High-frequency tip flutter during strong gusts
      const flutter =
        Math.sin(x * 0.028 - t * 7.4 + phase) * (0.04 + gustEnvelope * 0.11);

      const combined =
        prevailing +
        (wave1 * 0.22 + wave2 * 0.14) +
        gustEnvelope * 0.46 +
        flutter;

      return combined / stiffness;
    };

    const drawCrispWildflower = (
      x: number,
      y: number,
      radius: number,
      leanAngle: number,
      isDark: boolean,
      gustBoost: number
    ) => {
      const petalAlpha = Math.min(0.95, (isDark ? 0.72 : 0.78) + gustBoost * 0.2);
      const petalColor = isDark
        ? `rgba(244, 244, 248, ${petalAlpha.toFixed(3)})`
        : `rgba(36, 36, 42, ${(petalAlpha * 0.85).toFixed(3)})`;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(leanAngle * 0.35);

      // 5 delicate petals around the blossom center
      const petals = 5;
      ctx.fillStyle = petalColor;
      for (let p = 0; p < petals; p++) {
        const a = (p * Math.PI * 2) / petals;
        const px = Math.cos(a) * (radius * 0.68);
        const py = Math.sin(a) * (radius * 0.68);
        ctx.beginPath();
        ctx.arc(px, py, radius * 0.48, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle warm/silver core
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.32, 0, Math.PI * 2);
      ctx.fillStyle = isDark
        ? `rgba(180, 182, 192, ${(petalAlpha * 0.9).toFixed(3)})`
        : `rgba(245, 245, 247, 0.95)`;
      ctx.fill();

      ctx.restore();
    };

    const drawBokehBlossom = (
      x: number,
      y: number,
      radius: number,
      isDark: boolean,
      layer: number,
      gustBoost: number
    ) => {
      const baseAlpha =
        layer === 3
          ? isDark
            ? 0.22
            : 0.18
          : isDark
          ? 0.15
          : 0.13;
      const alpha = Math.min(0.42, baseAlpha + gustBoost * 0.08);
      const grad = ctx.createRadialGradient(x, y, radius * 0.1, x, y, radius);
      if (isDark) {
        grad.addColorStop(0, `rgba(248, 248, 252, ${(alpha * 1.35).toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(226, 228, 236, ${(alpha * 0.85).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(226, 228, 236, 0)');
      } else {
        grad.addColorStop(0, `rgba(45, 45, 52, ${(alpha * 1.25).toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(75, 75, 84, ${(alpha * 0.75).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(75, 75, 84, 0)');
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    };

    const render = (now: number) => {
      const t = (now - startTime) * 0.001;
      const isDark = themeRef.current === 'dark';

      ctx.clearRect(0, 0, width, height);

      // Decay mouse velocity impulse smoothly
      mouse.vx *= 0.92;

      // 1. Subtle atmospheric ground shadow / hillside silhouette at the base
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, height + 20);
      for (let sx = 0; sx <= width; sx += 32) {
        const sy = getHillBaseline(sx / width, height) - 18;
        ctx.lineTo(sx, sy);
      }
      ctx.lineTo(width, height + 20);
      ctx.closePath();

      const hillGrad = ctx.createLinearGradient(0, height * 0.45, 0, height);
      if (isDark) {
        hillGrad.addColorStop(0, 'rgba(15, 15, 16, 0)');
        hillGrad.addColorStop(0.55, 'rgba(12, 12, 14, 0.55)');
        hillGrad.addColorStop(1, 'rgba(8, 8, 10, 0.92)');
      } else {
        hillGrad.addColorStop(0, 'rgba(246, 246, 246, 0)');
        hillGrad.addColorStop(0.55, 'rgba(228, 228, 232, 0.45)');
        hillGrad.addColorStop(1, 'rgba(212, 212, 218, 0.82)');
      }
      ctx.fillStyle = hillGrad;
      ctx.fill();
      ctx.restore();

      // 2. Render drifting bokeh motes in the air above the meadow
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        const gustAtMote = Math.max(
          0,
          Math.sin(m.x * 0.003 - t * 1.8 + m.phase)
        );
        m.x += m.vx + gustAtMote * 0.85;
        m.y += m.vy + Math.sin(t * 1.6 + m.phase) * 0.12;

        if (m.x > width + 20) m.x = -20;
        if (m.y < 12) m.y = height * 0.75;
        if (m.y > height - 8) m.y = height * 0.35;

        if (m.isBokeh) {
          drawBokehBlossom(m.x, m.y, m.radius, isDark, 0, gustAtMote * 0.4);
        } else {
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
          ctx.fillStyle = isDark
            ? `rgba(232, 234, 242, ${(m.alpha * (0.6 + gustAtMote * 0.4)).toFixed(3)})`
            : `rgba(70, 72, 80, ${(m.alpha * 0.65).toFixed(3)})`;
          ctx.fill();
        }
      }

      // 3. Render wind-swept grass blades & wildflowers across depth layers
      ctx.lineCap = 'round';

      for (let i = 0; i < blades.length; i++) {
        const b = blades[i];
        const x0 = b.xNorm * width;
        const y0 = getHillBaseline(b.xNorm, height) + b.yOffset;

        let windBend =
          b.baseLean + sampleWindField(x0, t, b.phase, b.stiffness);

        // Interactive cursor breeze when hovering near the bottom meadow
        if (mouse.x > -1000 && mouse.y > -80) {
          const dx = x0 - mouse.x;
          const dy = y0 - b.height * 0.5 - mouse.y;
          const distSq = dx * dx + dy * dy;
          const interactRadius = 150;
          if (distSq < interactRadius * interactRadius) {
            const dist = Math.sqrt(distSq) || 1;
            const influence = Math.pow(1 - dist / interactRadius, 1.6);
            const pushDir = dx >= 0 ? 1 : -1;
            windBend +=
              (pushDir * 0.32 + mouse.vx * 0.022) * influence;
          }
        }

        // Clamp bend so blades arch gracefully along the slope without folding into the ground
        const clampedBend = Math.max(-0.45, Math.min(1.18, windBend));
        const gustHighlight = Math.max(0, Math.min(1, (clampedBend - 0.22) * 1.35));

        // Compute quadratic Bezier control point & tip
        const sinB = Math.sin(clampedBend);
        const cosB = Math.cos(clampedBend);

        const cx = x0 + sinB * (b.height * 0.42);
        const cy = y0 - cosB * (b.height * 0.54);
        const tx = x0 + sinB * b.height;
        const ty = y0 - cosB * (b.height * 0.92);

        // Monochrome Black Theme Palette (Charcoal roots -> Silver/Obsidian wind-lit tips)
        if (isDark) {
          const baseTone =
            b.layer === 0
              ? 36 + b.lumShift * 8
              : b.layer === 1
              ? 58 + b.lumShift * 14
              : b.layer === 2
              ? 88 + b.lumShift * 18 + gustHighlight * 54
              : 42 + b.lumShift * 10;

          const tone = Math.max(24, Math.min(205, Math.round(baseTone)));
          const alpha =
            b.layer === 0
              ? 0.28
              : b.layer === 1
              ? 0.42 + gustHighlight * 0.14
              : b.layer === 2
              ? 0.54 + gustHighlight * 0.24
              : 0.26;

          ctx.strokeStyle = `rgba(${tone}, ${tone}, ${Math.min(220, tone + 6)}, ${alpha.toFixed(3)})`;
        } else {
          // Light theme monochrome ink/graphite blades
          const baseTone =
            b.layer === 0
              ? 185 + b.lumShift * 12
              : b.layer === 1
              ? 145 + b.lumShift * 16
              : b.layer === 2
              ? 95 + b.lumShift * 18 - gustHighlight * 35
              : 165 + b.lumShift * 12;

          const tone = Math.max(35, Math.min(210, Math.round(baseTone)));
          const alpha =
            b.layer === 0
              ? 0.26
              : b.layer === 1
              ? 0.38
              : b.layer === 2
              ? 0.52 + gustHighlight * 0.18
              : 0.22;

          ctx.strokeStyle = `rgba(${tone}, ${tone}, ${tone + 4}, ${alpha.toFixed(3)})`;
        }

        ctx.lineWidth = b.thickness;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo(cx, cy, tx, ty);
        ctx.stroke();

        // Draw wildflower blossom at the tip of flower-bearing stems
        if (b.hasFlower) {
          if (b.flowerBokeh) {
            drawBokehBlossom(
              tx,
              ty,
              b.flowerScale,
              isDark,
              b.layer,
              gustHighlight
            );
          } else {
            drawCrispWildflower(
              tx,
              ty,
              b.flowerScale,
              clampedBend,
              isDark,
              gustHighlight
            );
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed bottom-0 inset-x-0 pointer-events-none z-[5] overflow-hidden select-none"
      style={{
        WebkitMaskImage:
          'linear-gradient(to top, rgba(0,0,0,1) 55%, rgba(0,0,0,0.65) 82%, rgba(0,0,0,0) 100%)',
        maskImage:
          'linear-gradient(to top, rgba(0,0,0,1) 55%, rgba(0,0,0,0.65) 82%, rgba(0,0,0,0) 100%)',
      }}
    >
      <canvas ref={canvasRef} className="block w-full" />
    </div>
  );
};
