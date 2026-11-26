import React, { useEffect, useRef } from 'react';

interface ConstellationCanvasProps {
  theme: 'dark' | 'light';
}

interface PlexusNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  // Elastic hover displacement so nodes respond smoothly and settle back without clumping
  ox: number;
  oy: number;
  ovx: number;
  ovy: number;
  radius: number;
  depth: number; // 0.35 (far background) to 1.0 (foreground)
  hoverIntensity: number;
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

    const pointer = {
      x: -9999,
      y: -9999,
      targetX: -9999,
      targetY: -9999,
      vx: 0,
      vy: 0,
      active: false,
      presence: 0, // Smooth 0..1 fade when entering/leaving viewport
    };

    // Create constellation nodes matching the triangulated plexus aesthetic
    const createNodes = (w: number, h: number): PlexusNode[] => {
      const area = w * h;
      const count = Math.min(110, Math.max(52, Math.floor(area / 15500)));
      const nodes: PlexusNode[] = [];

      for (let i = 0; i < count; i++) {
        const depth = 0.35 + Math.random() * 0.65;
        const speed = (0.1 + Math.random() * 0.18) * depth;
        const angle = Math.random() * Math.PI * 2;

        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          ox: 0,
          oy: 0,
          ovx: 0,
          ovy: 0,
          radius: (0.95 + Math.random() * 1.35) * (0.65 + depth * 0.4),
          depth,
          hoverIntensity: 0,
        });
      }
      return nodes;
    };

    let nodes = createNodes(width, height);

    const handleResize = () => {
      if (!canvas) return;
      setupCanvasSize();
      nodes = createNodes(width, height);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!pointer.active && pointer.x < -1000) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      }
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

    const maxLinkDistance = 148;
    const hoverRadius = 210;
    let lastTime = performance.now();

    const render = (now: number) => {
      // Normalize frame delta to 60fps so responsiveness is consistent on 60Hz/120Hz displays
      const dt = Math.min(2, Math.max(0.4, (now - lastTime) / 16.667));
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';
      // Dark mode: soft, airy starlight silver-white
      // Light mode: crisp graphite/charcoal ink tone on tactile #F6F6F6 paper
      const rgb = isDark ? '236, 240, 248' : '82, 88, 100';

      // Snappy yet silky cursor tracking with smooth presence fade
      const targetPresence = pointer.active ? 1 : 0;
      pointer.presence += (targetPresence - pointer.presence) * (1 - Math.pow(1 - 0.14, dt));

      if (pointer.active) {
        const prevX = pointer.x;
        const prevY = pointer.y;
        const follow = 1 - Math.pow(1 - 0.32, dt);
        pointer.x += (pointer.targetX - pointer.x) * follow;
        pointer.y += (pointer.targetY - pointer.y) * follow;

        // Smooth pointer velocity for subtle directional wake response
        const instVx = (pointer.x - prevX) / dt;
        const instVy = (pointer.y - prevY) / dt;
        pointer.vx += (instVx - pointer.vx) * 0.25;
        pointer.vy += (instVy - pointer.vy) * 0.25;
      } else {
        pointer.vx *= Math.pow(0.88, dt);
        pointer.vy *= Math.pow(0.88, dt);
      }

      const pointerSpeed = Math.min(24, Math.hypot(pointer.vx, pointer.vy));
      const dynamicHoverRadius = hoverRadius + pointerSpeed * 1.4;

      // Update node positions, spring-damped hover offsets, and hover proximity
      const springStiffness = 0.045;
      const springDamping = Math.pow(0.84, dt);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx * dt;
        n.y += n.vy * dt;

        // Soft bounce at edges
        if (n.x < 0) {
          n.x = 0;
          n.vx *= -1;
        } else if (n.x > width) {
          n.x = width;
          n.vx *= -1;
        }
        if (n.y < 0) {
          n.y = 0;
          n.vy *= -1;
        } else if (n.y > height) {
          n.y = height;
          n.vy *= -1;
        }

        // Elastic return force toward natural drifting position
        n.ovx += -n.ox * springStiffness * dt;
        n.ovy += -n.oy * springStiffness * dt;

        let targetHover = 0;

        if (pointer.presence > 0.01 && pointer.x > -1000) {
          const rx = n.x + n.ox;
          const ry = n.y + n.oy;
          const dx = pointer.x - rx;
          const dy = pointer.y - ry;
          const distSq = dx * dx + dy * dy;

          if (distSq < dynamicHoverRadius * dynamicHoverRadius) {
            const dist = Math.sqrt(distSq);
            const linear = 1 - dist / dynamicHoverRadius;
            // Smooth cubic falloff eliminates any harsh circular boundary
            const eased = linear * linear * (3 - 2 * linear);
            targetHover = eased * pointer.presence;

            // Responsive, feather-light magnetic attraction + directional cursor wake
            if (dist > 18) {
              const pull = eased * 0.24 * n.depth * pointer.presence * dt;
              n.ovx += (dx / dist) * pull + pointer.vx * eased * 0.018 * n.depth;
              n.ovy += (dy / dist) * pull + pointer.vy * eased * 0.018 * n.depth;
            }
          }
        }

        // Apply damping and clamp displacement so nodes never clump
        n.ovx *= springDamping;
        n.ovy *= springDamping;
        n.ox += n.ovx * dt;
        n.oy += n.ovy * dt;

        const maxOffset = 18 * n.depth;
        const offsetMag = Math.hypot(n.ox, n.oy);
        if (offsetMag > maxOffset) {
          n.ox = (n.ox / offsetMag) * maxOffset;
          n.oy = (n.oy / offsetMag) * maxOffset;
        }

        // Fast attack on hover, soft linger on exit
        const hoverRate = targetHover > n.hoverIntensity ? 0.28 : 0.09;
        n.hoverIntensity +=
          (targetHover - n.hoverIntensity) * (1 - Math.pow(1 - hoverRate, dt));
      }

      // Draw triangulated constellation lines between nearby nodes
      const maxLinkSq = maxLinkDistance * maxLinkDistance;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const ax = a.x + a.ox;
        const ay = a.y + a.oy;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const bx = b.x + b.ox;
          const by = b.y + b.oy;
          const dx = ax - bx;
          const dy = ay - by;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxLinkSq) {
            const dist = Math.sqrt(distSq);
            const distRatio = 1 - dist / maxLinkDistance;
            const smoothDist = distRatio * distRatio;
            const avgDepth = (a.depth + b.depth) * 0.5;
            const hoverBoost = (a.hoverIntensity + b.hoverIntensity) * 0.5;

            // Quiet baseline; gently illuminates nearby mesh on hover
            const baseAlpha = (isDark ? 0.05 : 0.085) * avgDepth;
            const hoverAlpha = (isDark ? 0.145 : 0.19) * hoverBoost;
            const lineAlpha = (baseAlpha + hoverAlpha) * smoothDist;

            if (lineAlpha > 0.004) {
              ctx.beginPath();
              ctx.moveTo(ax, ay);
              ctx.lineTo(bx, by);
              ctx.strokeStyle = `rgba(${rgb}, ${lineAlpha.toFixed(4)})`;
              ctx.lineWidth = 0.55 + hoverBoost * 0.35;
              ctx.stroke();
            }
          }
        }

        // Delicate, tapered filaments linking hovered nodes toward cursor
        if (pointer.presence > 0.01 && a.hoverIntensity > 0.08) {
          const filamentAlpha =
            a.hoverIntensity *
            a.hoverIntensity *
            (isDark ? 0.12 : 0.16) *
            a.depth;

          if (filamentAlpha > 0.005) {
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${rgb}, ${filamentAlpha.toFixed(4)})`;
            ctx.lineWidth = 0.55;
            ctx.stroke();
          }
        }
      }

      // Draw crisp HiDPI constellation nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const nx = n.x + n.ox;
        const ny = n.y + n.oy;
        const baseNodeAlpha = (isDark ? 0.13 : 0.2) * n.depth;
        const hoverNodeAlpha = (isDark ? 0.34 : 0.38) * n.hoverIntensity;
        const alpha = Math.min(0.58, baseNodeAlpha + hoverNodeAlpha);
        const r = n.radius + n.hoverIntensity * 0.65;

        ctx.beginPath();
        ctx.arc(nx, ny, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(4)})`;
        ctx.fill();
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
      {/* Tactile Paper Color & Grain Texture in Both Dark & Light Modes */}
      {theme === 'light' ? (
        <>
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
        </>
      ) : (
        <>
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
        </>
      )}

      {/* Interactive Constellation / Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};
