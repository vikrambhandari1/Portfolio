import React, { useEffect, useLayoutEffect, useRef } from 'react';

export interface ThemeTransitionWave {
  id: number;
  fromTheme: 'dark' | 'light';
  toTheme: 'dark' | 'light';
  originX: number;
  originY: number;
}

interface NanotechThemeTransitionProps {
  wave: ThemeTransitionWave | null;
  onComplete: (id: number) => void;
}

function hash2D(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function angularNoise(angle: number, seedOffset: number): number {
  return (
    Math.sin(angle * 8 + seedOffset) * 0.4 +
    Math.cos(angle * 15 - seedOffset * 1.7) * 0.34 +
    Math.sin(angle * 27 + seedOffset * 2.3) * 0.26
  );
}

// Smooth elastic snap curve (C^infinity continuous — zero stuttering or step jumps)
function snapEaseOut(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  const c1 = 1.55;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(clamped - 1, 3) + c1 * Math.pow(clamped - 1, 2);
}

export const NanotechThemeTransition: React.FC<NanotechThemeTransitionProps> = ({
  wave,
  onComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // useLayoutEffect guarantees Frame 0 paints the outgoing mask BEFORE the browser paints the new theme DOM,
  // completely eliminating any initial 1-frame flash or stutter.
  useLayoutEffect(() => {
    if (!wave) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      const timer = window.setTimeout(() => {
        onCompleteRef.current(wave.id);
      }, 180);
      return () => window.clearTimeout(timer);
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const { originX, originY, fromTheme, toTheme, id } = wave;
    const outgoingFill = fromTheme === 'dark' ? '#0F0F10' : '#F6F6F6';
    const incomingToLight = toTheme === 'light';

    // Immediately mask the screen synchronously before first paint
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = outgoingFill;
    ctx.fillRect(0, 0, width, height);

    // Compute maximum radial distance from toggle icon to furthest viewport corner
    const maxCornerDist = Math.max(
      Math.hypot(originX, originY),
      Math.hypot(width - originX, originY),
      Math.hypot(originX, height - originY),
      Math.hypot(width - originX, height - originY)
    );

    // Minimalist micro-hexagon lattice (6px mobile / 7px desktop)
    const hexRadius = width < 768 ? 6 : 7;
    const hexWidth = Math.sqrt(3) * hexRadius;
    const vertStep = 1.5 * hexRadius;
    const cols = Math.ceil(width / hexWidth) + 2;
    const rows = Math.ceil(height / vertStep) + 2;
    const totalCells = (rows + 2) * (cols + 2);

    const waveSeed = (id % 97) * 1.37 + 0.5;
    const jitterSpan = 42;
    const bandWidth = 90;
    const leadEdge = bandWidth * 0.42;
    const trailEdge = bandWidth * 0.68;
    const totalBand = leadEdge + trailEdge;

    // Flat typed arrays for zero-GC-pressure lattice storage
    const rawCx = new Float32Array(totalCells);
    const rawCy = new Float32Array(totalCells);
    const rawUx = new Float32Array(totalCells);
    const rawUy = new Float32Array(totalCells);
    const rawDist = new Float32Array(totalCells);
    const rawEffDist = new Float32Array(totalCells);
    const rawAngle = new Float32Array(totalCells);
    const rawSeed = new Float32Array(totalCells);
    const rawTier = new Uint8Array(totalCells);

    // O(N) radial bucketing so each frame ONLY inspects cells in the thin active wavefront annulus
    const bucketSize = 24;
    const maxPossibleDist = maxCornerDist + hexRadius * 4;
    const numBuckets = Math.ceil(maxPossibleDist / bucketSize) + 2;
    const bucketCounts = new Int32Array(numBuckets);

    let count = 0;
    for (let row = -1; row <= rows; row++) {
      const cy = row * vertStep;
      const xOffset = (row & 1) !== 0 ? hexWidth * 0.5 : 0;
      for (let col = -1; col <= cols; col++) {
        const cx = col * hexWidth + xOffset;
        const dx = cx - originX;
        const dy = cy - originY;
        const dist = Math.hypot(dx, dy);
        const invDist = dist > 0.001 ? 1 / dist : 0;
        const angle = Math.atan2(dy, dx);
        const cellRand = hash2D(col + 64, row + 64);
        const rayJitter = angularNoise(angle, waveSeed);

        const steppedRand = Math.floor(cellRand * 5) / 4 - 0.5;
        const jitter = (rayJitter * 0.52 + steppedRand * 0.88) * jitterSpan;
        const nearScale = Math.min(1, dist / 60);
        const effDist = Math.max(0, dist + jitter * nearScale);

        rawCx[count] = cx;
        rawCy[count] = cy;
        rawUx[count] = dx * invDist;
        rawUy[count] = dy * invDist;
        rawDist[count] = dist;
        rawEffDist[count] = effDist;
        rawAngle[count] = angle;
        rawSeed[count] = cellRand;
        rawTier[count] = Math.abs(row * 3 + col * 5) % 4;

        const bIdx = Math.min(numBuckets - 1, Math.floor(dist / bucketSize));
        bucketCounts[bIdx]++;
        count++;
      }
    }

    // Prefix sums for counting-sort into radial buckets
    const bucketStarts = new Int32Array(numBuckets + 1);
    for (let b = 0; b < numBuckets; b++) {
      bucketStarts[b + 1] = bucketStarts[b] + bucketCounts[b];
    }

    const writeCursor = new Int32Array(bucketStarts.subarray(0, numBuckets));
    const cxArr = new Float32Array(count);
    const cyArr = new Float32Array(count);
    const uxArr = new Float32Array(count);
    const uyArr = new Float32Array(count);
    const effDistArr = new Float32Array(count);
    const angleArr = new Float32Array(count);
    const seedArr = new Float32Array(count);
    const tierArr = new Uint8Array(count);

    for (let i = 0; i < count; i++) {
      const bIdx = Math.min(numBuckets - 1, Math.floor(rawDist[i] / bucketSize));
      const pos = writeCursor[bIdx]++;
      cxArr[pos] = rawCx[i];
      cyArr[pos] = rawCy[i];
      uxArr[pos] = rawUx[i];
      uyArr[pos] = rawUy[i];
      effDistArr[pos] = rawEffDist[i];
      angleArr[pos] = rawAngle[i];
      seedArr[pos] = rawSeed[i];
      tierArr[pos] = rawTier[i];
    }

    // Precompute unit hexagon vertices
    const unitHexCos = new Float32Array(6);
    const unitHexSin = new Float32Array(6);
    for (let k = 0; k < 6; k++) {
      const a = (Math.PI / 180) * (60 * k - 30);
      unitHexCos[k] = Math.cos(a);
      unitHexSin[k] = Math.sin(a);
    }

    const traceHexSubpath = (cx: number, cy: number, r: number) => {
      ctx.moveTo(cx + r * unitHexCos[0], cy + r * unitHexSin[0]);
      ctx.lineTo(cx + r * unitHexCos[1], cy + r * unitHexSin[1]);
      ctx.lineTo(cx + r * unitHexCos[2], cy + r * unitHexSin[2]);
      ctx.lineTo(cx + r * unitHexCos[3], cy + r * unitHexSin[3]);
      ctx.lineTo(cx + r * unitHexCos[4], cy + r * unitHexSin[4]);
      ctx.lineTo(cx + r * unitHexCos[5], cy + r * unitHexSin[5]);
      ctx.closePath();
    };

    const traceSingleHex = (cx: number, cy: number, r: number) => {
      ctx.beginPath();
      traceHexSubpath(cx, cy, r);
    };

    // Strictly monochrome silver, graphite, obsidian & paper palette
    const facetFillRgb = incomingToLight ? '242, 243, 245' : '20, 21, 24';
    const facetCoreRgb = incomingToLight ? '78, 84, 96' : '228, 232, 240';
    const rimStrokeRgb = incomingToLight ? '58, 64, 76' : '236, 240, 248';
    const sparkCoreRgb = incomingToLight ? '32, 36, 44' : '250, 252, 255';
    const sparkHaloRgb = incomingToLight ? '125, 132, 146' : '168, 178, 196';

    // Strictly uniform 0.9-second sweep from icon center to past the furthest viewport corner
    const durationMs = 900;
    const startRadius = -leadEdge;
    const endRadius = maxCornerDist + trailEdge + jitterSpan + hexRadius * 2;
    const radiusSpan = endRadius - startRadius;
    const punchHexR = hexRadius + 0.55;

    // Reusable scratch arrays for active band & frontier lightning (zero per-frame heap churn)
    const activeIndices: number[] = [];
    const activePhases: number[] = [];
    const activeEnergies: number[] = [];
    const frontierIndices: number[] = [];
    const frontierEnergies: number[] = [];

    const drawLightningArc = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      intensity: number,
      timeSeed: number,
      allowBranch: boolean
    ) => {
      const steps = 4;
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy);
      if (len < 2) return;

      const nx = -dy / len;
      const ny = dx / len;
      const maxOffset = Math.min(7.5, len * 0.22);

      const ptsX = [x1, 0, 0, 0, x2];
      const ptsY = [y1, 0, 0, 0, y2];

      for (let s = 1; s < steps; s++) {
        const t = s / steps;
        const n = hash2D(x1 * 0.17 + s * 7.1, y2 * 0.19 + timeSeed) - 0.5;
        const offset = n * 2 * maxOffset * Math.sin(t * Math.PI);
        ptsX[s] = x1 + dx * t + nx * offset;
        ptsY[s] = y1 + dy * t + ny * offset;
      }

      // Outer subtle monochrome electric aura
      ctx.beginPath();
      ctx.moveTo(ptsX[0], ptsY[0]);
      for (let s = 1; s <= steps; s++) {
        ctx.lineTo(ptsX[s], ptsY[s]);
      }
      ctx.strokeStyle = `rgba(${sparkHaloRgb}, ${(intensity * 0.34).toFixed(3)})`;
      ctx.lineWidth = 1.35;
      ctx.stroke();

      // Crisp inner hairline electric core filament
      ctx.beginPath();
      ctx.moveTo(ptsX[0], ptsY[0]);
      for (let s = 1; s <= steps; s++) {
        ctx.lineTo(ptsX[s], ptsY[s]);
      }
      ctx.strokeStyle = `rgba(${sparkCoreRgb}, ${(intensity * 0.82).toFixed(3)})`;
      ctx.lineWidth = 0.65;
      ctx.stroke();

      // Secondary micro-branch fork
      if (allowBranch && len > 11) {
        const bx1 = ptsX[2];
        const by1 = ptsY[2];
        const branchAngle =
          Math.atan2(dy, dx) +
          (hash2D(bx1, timeSeed) > 0.5 ? 0.55 : -0.55);
        const branchLen = len * 0.44;
        const bx2 = bx1 + Math.cos(branchAngle) * branchLen;
        const by2 = by1 + Math.sin(branchAngle) * branchLen;
        const bMidX =
          (bx1 + bx2) * 0.5 +
          nx * (hash2D(by1, timeSeed * 1.3) - 0.5) * 4.5;
        const bMidY =
          (by1 + by2) * 0.5 +
          ny * (hash2D(bx1, timeSeed * 1.7) - 0.5) * 4.5;

        ctx.beginPath();
        ctx.moveTo(bx1, by1);
        ctx.lineTo(bMidX, bMidY);
        ctx.lineTo(bx2, by2);
        ctx.strokeStyle = `rgba(${sparkCoreRgb}, ${(intensity * 0.52).toFixed(3)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    };

    // Anchor clock to the very first rAF timestamp so Frame 0 always begins at elapsed = 0ms
    let startTime: number | null = null;
    let rafId = 0;

    const render = (now: number) => {
      if (startTime === null) {
        startTime = now;
      }
      const elapsed = now - startTime;
      // 100% uniform, constant-velocity linear progression from start to end
      const progress = Math.min(1, elapsed / durationMs);
      const waveRadius = startRadius + progress * radiusSpan;

      // Step 1: Fill entire viewport with outgoing theme in O(1)
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = outgoingFill;
      ctx.fillRect(0, 0, width, height);

      // Step 2: Punch out already-revealed inner region + jagged frontier hexagons in O(annulus)
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = '#000';

      // Safe inner disc guaranteed 100% passed (effectiveDist < waveRadius - trailEdge)
      const innerClearR = Math.max(
        0,
        waveRadius - trailEdge - jitterSpan - hexRadius * 2
      );
      if (innerClearR > 0) {
        ctx.beginPath();
        ctx.arc(originX, originY, innerClearR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Compute exact radial bucket window covering only the thin jagged annulus
      const minCheckDist = Math.max(0, innerClearR - hexRadius * 2);
      const maxCheckDist = Math.max(
        0,
        waveRadius + leadEdge + jitterSpan + hexRadius * 2
      );
      const startBucket = Math.min(
        numBuckets - 1,
        Math.floor(minCheckDist / bucketSize)
      );
      const endBucket = Math.min(
        numBuckets - 1,
        Math.floor(maxCheckDist / bucketSize)
      );

      activeIndices.length = 0;
      activePhases.length = 0;
      activeEnergies.length = 0;
      frontierIndices.length = 0;
      frontierEnergies.length = 0;

      // Batch all punched-out hexagon slots in the annulus into ONE destination-out fill
      ctx.beginPath();
      const idxStart = bucketStarts[startBucket];
      const idxEnd = bucketStarts[endBucket + 1];

      for (let i = idxStart; i < idxEnd; i++) {
        const delta = effDistArr[i] - waveRadius;
        if (delta < leadEdge) {
          // Punch out this hexagon slot so the live incoming theme shines through
          traceHexSubpath(cxArr[i], cyArr[i], punchHexR);

          if (delta > -trailEdge) {
            const localPhase = (leadEdge - delta) / totalBand;
            const clampedPhase =
              localPhase < 0 ? 0 : localPhase > 1 ? 1 : localPhase;
            const energy = Math.sin(clampedPhase * Math.PI);

            activeIndices.push(i);
            activePhases.push(clampedPhase);
            activeEnergies.push(energy);

            if (energy > 0.52) {
              frontierIndices.push(i);
              frontierEnergies.push(energy);
            }
          }
        }
      }
      ctx.fill();

      // Step 3: Draw snappable micro-hexagons & monochrome electric arcs on top (source-over)
      ctx.globalCompositeOperation = 'source-over';

      for (let k = 0; k < activeIndices.length; k++) {
        const i = activeIndices[k];
        const clampedPhase = activePhases[k];
        const energy = activeEnergies[k];
        const cx = cxArr[i];
        const cy = cyArr[i];

        if (clampedPhase < 0.45) {
          // Leading half: smooth continuous contraction of outgoing micro-hexagon
          const shrinkT = clampedPhase / 0.45;
          const easedShrink = 1 - shrinkT * shrinkT * 0.72;
          const r = Math.max(1.5, hexRadius * easedShrink);

          traceSingleHex(cx, cy, r);
          ctx.fillStyle = outgoingFill;
          ctx.fill();

          ctx.strokeStyle = `rgba(${rimStrokeRgb}, ${(energy * 0.54).toFixed(3)})`;
          ctx.lineWidth = 0.55;
          ctx.stroke();
        } else {
          // Trailing half: incoming nanotech micro-hex glides radially and snaps crisply into its slot
          const lockRaw = (clampedPhase - 0.45) / 0.55;
          const snappedLock = snapEaseOut(Math.min(1, lockRaw * 1.22));

          const slideT = Math.max(0, 1 - lockRaw * 1.35);
          const slideOffset = slideT * slideT * 3.4;
          const drawX = cx - uxArr[i] * slideOffset;
          const drawY = cy - uyArr[i] * slideOffset;

          const facetScale = Math.max(
            0.28,
            Math.min(1.04, 0.34 + snappedLock * 0.66)
          );
          const dissolveAlpha = (1 - lockRaw) * 0.76;

          traceSingleHex(drawX, drawY, hexRadius * facetScale);
          ctx.fillStyle = `rgba(${facetFillRgb}, ${(dissolveAlpha * 0.6).toFixed(3)})`;
          ctx.fill();

          // Smooth bell flash right as the tile snaps into position
          const flashDist = Math.abs(lockRaw - 0.62) / 0.18;
          const snapFlash =
            flashDist < 1 ? (1 - flashDist * flashDist) * 0.28 : 0;
          const strokeAlpha = Math.min(0.86, energy * 0.6 + snapFlash);

          ctx.strokeStyle = `rgba(${rimStrokeRgb}, ${strokeAlpha.toFixed(3)})`;
          ctx.lineWidth = 0.55 + snapFlash * 0.65;
          ctx.stroke();

          // Minimalist inner core plate on every 4th micro-hex
          if (tierArr[i] === 0 && energy > 0.42) {
            traceSingleHex(drawX, drawY, hexRadius * facetScale * 0.46);
            ctx.strokeStyle = `rgba(${facetCoreRgb}, ${(energy * 0.4).toFixed(3)})`;
            ctx.lineWidth = 0.45;
            ctx.stroke();
          }
        }
      }

      // Crisp minimalist origin hex pulse during initial 260ms
      if (elapsed < 260) {
        const pulseT = elapsed / 260;
        const pulseR = 6 + pulseT * 28;
        const pulseAlpha = (1 - pulseT) * 0.58;
        traceSingleHex(originX, originY, pulseR);
        ctx.strokeStyle = `rgba(${sparkCoreRgb}, ${pulseAlpha.toFixed(3)})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }

      // Step 4: Fine branching monochrome wave lightning along the active frontier
      const fLen = frontierIndices.length;
      if (fLen > 1) {
        const lightningBucket = Math.floor(elapsed / 30);

        // Sort small frontier order index by angle
        const order = new Array<number>(fLen);
        for (let k = 0; k < fLen; k++) order[k] = k;
        order.sort((a, b) => angleArr[frontierIndices[a]] - angleArr[frontierIndices[b]]);

        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        const stride = Math.max(1, Math.floor(fLen / 54));
        for (let p = 0; p < fLen; p += stride) {
          const currSlot = order[p];
          const currIdx = frontierIndices[currSlot];
          const currEnergy = frontierEnergies[currSlot];
          const currCx = cxArr[currIdx];
          const currCy = cyArr[currIdx];
          const currSeed = seedArr[currIdx];
          const currAngle = angleArr[currIdx];

          const flicker = hash2D(currSeed * 91.7, lightningBucket * 3.1);

          // 1) Perimeter lightning arc jumping across neighboring micro-hexagons
          if (flicker > 0.38) {
            const nextSlot =
              order[(p + Math.max(1, Math.floor(stride * 0.85))) % fLen];
            const nextIdx = frontierIndices[nextSlot];
            const nextCx = cxArr[nextIdx];
            const nextCy = cyArr[nextIdx];
            const spanDist = Math.hypot(nextCx - currCx, nextCy - currCy);

            if (spanDist > 6 && spanDist < hexRadius * 7.2) {
              const arcIntensity = Math.min(
                1,
                (currEnergy + frontierEnergies[nextSlot]) * 0.52
              );
              drawLightningArc(
                currCx,
                currCy,
                nextCx,
                nextCy,
                arcIntensity,
                lightningBucket + p * 0.31,
                flicker > 0.7
              );
            }
          }

          // 2) Radial forward lightning tendrils reaching ahead into unformed space
          if (flicker > 0.74) {
            const reachLen = hexRadius * (2.0 + currSeed * 2.5);
            const spread = (hash2D(currCx, lightningBucket) - 0.5) * 0.5;
            const tx = currCx + Math.cos(currAngle + spread) * reachLen;
            const ty = currCy + Math.sin(currAngle + spread) * reachLen;

            drawLightningArc(
              currCx,
              currCy,
              tx,
              ty,
              currEnergy * 0.82,
              lightningBucket * 1.7 + p,
              true
            );
          }

          // 3) Minimalist pinpoint spark nodes at active micro-hexagon vertices
          if (flicker > 0.54) {
            const vIdx = Math.floor(hash2D(currCy, lightningBucket) * 6) % 6;
            const vx = currCx + hexRadius * unitHexCos[vIdx];
            const vy = currCy + hexRadius * unitHexSin[vIdx];

            ctx.beginPath();
            ctx.arc(vx, vy, 0.85 * currEnergy, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${sparkCoreRgb}, ${(currEnergy * 0.88).toFixed(3)})`;
            ctx.fill();
          }
        }
      }

      if (progress < 1) {
        rafId = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, width, height);
        onCompleteRef.current(id);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [wave]);

  if (!wave) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[100] w-full h-full will-change-transform"
    />
  );
};
