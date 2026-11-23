import React, { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  z: number; // Depth layer: 0.2 (distant) to 1.0 (near)
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  tint: string;
}

interface CometStreak {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  alpha: number;
  maxAlpha: number;
  life: number;
  maxLife: number;
}

/**
 * Mont-Fort inspired scroll-reactive 3D galaxy depth canvas paired with
 * Perplexity Comet parabolic orbital geometry and celestial horizon light.
 */
export const CosmicCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const starTints = [
      '243, 239, 230', // Warm champagne starlight
      '226, 213, 190', // Soft gold-ivory
      '205, 220, 248', // Cool celestial blue-white
      '255, 255, 255', // Pure white
    ];

    // Create 260 layered stars across 3 depth planes
    const starCount = Math.min(280, Math.floor((width * height) / 6500));
    const stars: Star[] = Array.from({ length: starCount }, () => {
      const z = Math.random() * 0.85 + 0.15;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        radius: z > 0.82 ? Math.random() * 1.3 + 0.6 : Math.random() * 0.9 + 0.3,
        baseAlpha: Math.random() * 0.55 + 0.18,
        twinkleSpeed: Math.random() * 0.012 + 0.003,
        twinkleOffset: Math.random() * Math.PI * 2,
        tint: starTints[Math.floor(Math.random() * starTints.length)],
      };
    });

    let targetScrollY = window.scrollY;
    let currentScrollY = window.scrollY;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    let comet: CometStreak | null = null;
    let frameCount = 0;
    let animationFrameId: number;

    const spawnComet = () => {
      comet = {
        x: Math.random() * width * 0.7 + width * 0.15,
        y: Math.random() * height * 0.35 + 20,
        vx: -3.2 - Math.random() * 1.8,
        vy: 1.1 + Math.random() * 0.9,
        length: 110 + Math.random() * 60,
        alpha: 0,
        maxAlpha: 0.48,
        life: 0,
        maxLife: 110,
      };
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY;
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / width - 0.5) * 28;
      targetMouseY = (e.clientY / height - 0.5) * 20;
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const render = () => {
      frameCount++;

      // Smoothly damp scroll and pointer values (Mont-Fort camera inertia)
      currentScrollY += (targetScrollY - currentScrollY) * 0.055;
      currentMouseX += (targetMouseX - currentMouseX) * 0.04;
      currentMouseY += (targetMouseY - currentMouseY) * 0.04;

      // 1. Deep Infinite Night Sky Base
      ctx.fillStyle = '#07090E';
      ctx.fillRect(0, 0, width, height);

      // 2. Subtle Galaxy / Milky Way Atmospheric Nebula Washes (shifts gently with scroll)
      const scrollRatio = currentScrollY / Math.max(1, document.body.scrollHeight - height);

      const nebula1X = width * 0.68 - currentMouseX * 0.6;
      const nebula1Y = height * (0.34 - scrollRatio * 0.12) - currentMouseY * 0.6;
      const grad1 = ctx.createRadialGradient(nebula1X, nebula1Y, 10, nebula1X, nebula1Y, width * 0.52);
      grad1.addColorStop(0, 'rgba(38, 56, 94, 0.16)');
      grad1.addColorStop(0.45, 'rgba(26, 36, 62, 0.08)');
      grad1.addColorStop(1, 'rgba(7, 9, 14, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const nebula2X = width * 0.25 + currentMouseX * 0.4;
      const nebula2Y = height * (0.62 - scrollRatio * 0.08) + currentMouseY * 0.4;
      const grad2 = ctx.createRadialGradient(nebula2X, nebula2Y, 10, nebula2X, nebula2Y, width * 0.46);
      grad2.addColorStop(0, 'rgba(182, 156, 120, 0.075)');
      grad2.addColorStop(0.5, 'rgba(92, 78, 62, 0.035)');
      grad2.addColorStop(1, 'rgba(7, 9, 14, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // 3. Perplexity Comet Signature Parabolic Orbital Arcs
      ctx.save();
      ctx.lineWidth = 1;

      // Primary sweeping celestial orbit
      ctx.beginPath();
      const orbit1CenterX = width * 0.58 + currentMouseX * 0.35;
      const orbit1CenterY = height * 0.52 - currentScrollY * 0.06;
      const orbit1Rx = Math.max(width, height) * 0.56;
      const orbit1Ry = Math.max(width, height) * 0.21;
      const orbit1Rot = -0.26 + scrollRatio * 0.12;
      ctx.ellipse(orbit1CenterX, orbit1CenterY, orbit1Rx, orbit1Ry, orbit1Rot, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(243, 239, 230, 0.065)';
      ctx.stroke();

      // Secondary intersecting parabolic arc
      ctx.beginPath();
      const orbit2CenterX = width * 0.42 - currentMouseX * 0.25;
      const orbit2CenterY = height * 0.85 - currentScrollY * 0.04;
      const orbit2Rx = Math.max(width, height) * 0.72;
      const orbit2Ry = Math.max(width, height) * 0.32;
      const orbit2Rot = 0.18 - scrollRatio * 0.08;
      ctx.ellipse(orbit2CenterX, orbit2CenterY, orbit2Rx, orbit2Ry, orbit2Rot, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(212, 197, 169, 0.045)';
      ctx.stroke();

      // Orbital node satellite traveling slowly along primary orbit
      const nodeAngle = frameCount * 0.0015 + scrollRatio * Math.PI * 1.4;
      const cosA = Math.cos(nodeAngle);
      const sinA = Math.sin(nodeAngle);
      const cosR = Math.cos(orbit1Rot);
      const sinR = Math.sin(orbit1Rot);
      const nodeX = orbit1CenterX + orbit1Rx * cosA * cosR - orbit1Ry * sinA * sinR;
      const nodeY = orbit1CenterY + orbit1Rx * cosA * sinR + orbit1Ry * sinA * cosR;

      ctx.beginPath();
      ctx.arc(nodeX, nodeY, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(243, 239, 230, 0.65)';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(nodeX, nodeY, 9, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(243, 239, 230, 0.15)';
      ctx.stroke();
      ctx.restore();

      // 4. Multi-Plane Parallax Stars (Mont-Fort scroll depth)
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        // Scroll parallax + subtle ambient drift
        const driftX = prefersReducedMotion ? 0 : frameCount * 0.025 * s.z;
        const parallaxY = currentScrollY * 0.18 * s.z;
        const mouseShiftX = currentMouseX * s.z;
        const mouseShiftY = currentMouseY * s.z;

        let drawX = (s.x + driftX + mouseShiftX) % width;
        if (drawX < 0) drawX += width;

        let drawY = (s.y - parallaxY + mouseShiftY) % height;
        if (drawY < 0) drawY += height;

        const twinkle = prefersReducedMotion
          ? 0
          : Math.sin(frameCount * s.twinkleSpeed + s.twinkleOffset) * 0.16;
        const alpha = Math.max(0.08, Math.min(0.92, s.baseAlpha + twinkle));

        ctx.beginPath();
        ctx.arc(drawX, drawY, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.tint}, ${alpha})`;
        ctx.fill();

        // Subtle cross-starlight flare on largest foreground stars
        if (s.z > 0.9 && s.radius > 1.35) {
          ctx.strokeStyle = `rgba(${s.tint}, ${alpha * 0.32})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(drawX - 4.5, drawY);
          ctx.lineTo(drawX + 4.5, drawY);
          ctx.moveTo(drawX, drawY - 4.5);
          ctx.lineTo(drawX, drawY + 4.5);
          ctx.stroke();
        }
      }

      // 5. Occasional Subtle Comet Streak
      if (!prefersReducedMotion) {
        if (!comet && frameCount % 420 === 120) {
          spawnComet();
        }

        if (comet) {
          comet.life++;
          comet.x += comet.vx;
          comet.y += comet.vy;

          const progress = comet.life / comet.maxLife;
          comet.alpha =
            progress < 0.25
              ? (progress / 0.25) * comet.maxAlpha
              : (1 - (progress - 0.25) / 0.75) * comet.maxAlpha;

          const tailX = comet.x - comet.vx * (comet.length / 4);
          const tailY = comet.y - comet.vy * (comet.length / 4);

          const cometGrad = ctx.createLinearGradient(comet.x, comet.y, tailX, tailY);
          cometGrad.addColorStop(0, `rgba(243, 239, 230, ${Math.max(0, comet.alpha)})`);
          cometGrad.addColorStop(0.3, `rgba(212, 197, 169, ${Math.max(0, comet.alpha * 0.45)})`);
          cometGrad.addColorStop(1, 'rgba(243, 239, 230, 0)');

          ctx.save();
          ctx.strokeStyle = cometGrad;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(comet.x, comet.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();
          ctx.restore();

          if (comet.life >= comet.maxLife) {
            comet = null;
          }
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block" />
      {/* Subtle radial vignette ensuring high-contrast foreground text readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(7, 9, 14, 0.12) 0%, rgba(7, 9, 14, 0.55) 100%)',
        }}
      />
    </div>
  );
};
