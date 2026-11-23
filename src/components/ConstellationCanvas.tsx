import React, { useEffect, useRef } from 'react';

interface ConstellationCanvasProps {
  theme: 'dark' | 'light';
}

interface PlexusNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number; // 0.3 (far background) to 1.0 (foreground)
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
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = {
      x: -9999,
      y: -9999,
      targetX: -9999,
      targetY: -9999,
      active: false,
    };

    // Create constellation nodes matching the triangulated plexus aesthetic
    const createNodes = (w: number, h: number): PlexusNode[] => {
      const area = w * h;
      const count = Math.min(115, Math.max(55, Math.floor(area / 15000)));
      const nodes: PlexusNode[] = [];

      for (let i = 0; i < count; i++) {
        const depth = 0.3 + Math.random() * 0.7;
        const speed = (0.12 + Math.random() * 0.22) * depth;
        const angle = Math.random() * Math.PI * 2;

        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: (1.1 + Math.random() * 1.7) * (0.65 + depth * 0.45),
          depth,
          hoverIntensity: 0,
        });
      }
      return nodes;
    };

    let nodes = createNodes(width, height);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      nodes = createNodes(width, height);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.targetX = e.touches[0].clientX;
        mouse.targetY = e.touches[0].clientY;
        mouse.active = true;
      }
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    const maxLinkDistance = 150;
    const hoverRadius = 190;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';
      // Dark mode: soft, airy starlight silver-white
      // Light mode: crisp graphite/charcoal ink tone on tactile #F6F6F6 paper
      const rgb = isDark ? '236, 240, 248' : '90, 96, 108';

      // Smooth cursor interpolation
      if (mouse.active) {
        if (mouse.x < -1000) {
          mouse.x = mouse.targetX;
          mouse.y = mouse.targetY;
        } else {
          mouse.x += (mouse.targetX - mouse.x) * 0.14;
          mouse.y += (mouse.targetY - mouse.y) * 0.14;
        }
      } else {
        mouse.x = -9999;
        mouse.y = -9999;
      }

      // Update node positions & hover proximity
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        // Soft wrap/bounce at edges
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

        // Check distance to cursor for interactive hover effect
        if (mouse.active) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < hoverRadius) {
            const factor = 1 - dist / hoverRadius;
            n.hoverIntensity += (factor - n.hoverIntensity) * 0.18;

            // Gentle interactive magnetic drift when hovering over nodes
            if (dist > 28) {
              n.x += (dx / dist) * factor * 0.38;
              n.y += (dy / dist) * factor * 0.38;
            }
          } else {
            n.hoverIntensity += (0 - n.hoverIntensity) * 0.08;
          }
        } else {
          n.hoverIntensity += (0 - n.hoverIntensity) * 0.08;
        }
      }

      // Draw triangulated constellation lines between nearby nodes
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxLinkDistance * maxLinkDistance) {
            const dist = Math.sqrt(distSq);
            const distRatio = 1 - dist / maxLinkDistance;
            const avgDepth = (a.depth + b.depth) * 0.5;
            const hoverBoost = Math.max(a.hoverIntensity, b.hoverIntensity);

            // Base line opacity is whisper-subtle; brightens gently on hover
            const baseAlpha = (isDark ? 0.065 : 0.11) * avgDepth;
            const hoverAlpha = (isDark ? 0.22 : 0.3) * hoverBoost;
            const lineAlpha = (baseAlpha + hoverAlpha) * distRatio;

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${rgb}, ${lineAlpha.toFixed(4)})`;
            ctx.lineWidth = 0.65 + hoverBoost * 0.55;
            ctx.stroke();
          }
        }

        // Draw interactive lines directly from cursor to hovered nodes
        if (mouse.active && a.hoverIntensity > 0.05) {
          const lineAlpha =
            a.hoverIntensity * (isDark ? 0.2 : 0.28) * a.depth;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${rgb}, ${lineAlpha.toFixed(4)})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }

      // Draw nodes (crisp small circles like the attached reference image)
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const baseNodeAlpha = (isDark ? 0.16 : 0.24) * n.depth;
        const hoverNodeAlpha = (isDark ? 0.48 : 0.52) * n.hoverIntensity;
        const alpha = Math.min(0.8, baseNodeAlpha + hoverNodeAlpha);
        const r = n.radius + n.hoverIntensity * 1.1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(4)})`;
        ctx.fill();
      }

      // Subtle cursor anchor node when hovering
      if (mouse.active && mouse.x > 0) {
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${isDark ? 0.32 : 0.36})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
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
