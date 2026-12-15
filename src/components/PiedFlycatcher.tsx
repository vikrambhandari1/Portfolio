import React, { useEffect, useRef } from 'react';

interface PiedFlycatcherProps {
  theme: 'dark' | 'light';
  behindContent?: boolean;
}

type BirdMode =
  | 'waiting'
  | 'fly_to'
  | 'hover_inspect'
  | 'land'
  | 'perched'
  | 'hop'
  | 'takeoff';

type PerchAction = 'idle' | 'chirp' | 'peck' | 'preen';
type PerchKind = 'line' | 'text' | 'icon';

interface PerchSegment {
  id: string;
  kind: PerchKind;
  category: 'line' | 'heading' | 'icon' | 'work';
  minX: number;
  maxX: number;
  y: number;
  allowHop: boolean;
  selector: string;
  edgeOffsetY: number;
  el: HTMLElement;
}

interface ActivePerch {
  id: string;
  kind: PerchKind;
  x: number;
  y: number;
  minX: number;
  maxX: number;
  allowHop: boolean;
  selector: string;
  edgeOffsetY: number;
  el: HTMLElement | null;
}

interface ChirpArcState {
  active: boolean;
  domHidden: boolean;
  age: number;
  duration: number;
  startX: number;
  startY: number;
  dir: 1 | -1;
  angle: number;
}

interface FeatherFleckState {
  active: boolean;
  domHidden: boolean;
  age: number;
  duration: number;
  startX: number;
  startY: number;
  vx: number;
  vy: number;
}

interface CuddleEmoteState {
  active: boolean;
  domHidden: boolean;
  age: number;
  duration: number;
  startX: number;
  startY: number;
  driftX: number;
  riseY: number;
  swayAmp: number;
  phase: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeInOutSine(t: number): number {
  return -(Math.cos(Math.PI * t) - 1) * 0.5;
}

function easeSmoothFlight(t: number): number {
  return easeInOutSine(t) * 0.55 + easeInOutCubic(t) * 0.45;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function randRange(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

// Compact, delicate bird proportions (~half previous size; feet rest cleanly at (40, 62) in 80x72 viewBox)
const SVG_W = 32;
const SVG_H = 28.8;
const FOOT_OFFSET_X = (40 / 80) * SVG_W; // 16px
const FOOT_OFFSET_Y = (62 / 72) * SVG_H; // 24.8px

/**
 * Measures the exact visible ink/element bounding box.
 * For text elements, uses a DOM Range so the bird sits strictly over visible glyphs
 * and never over trailing block/flex whitespace.
 */
function measureVisualRect(el: HTMLElement, kind: PerchKind): DOMRect | null {
  const elRect = el.getBoundingClientRect();
  if (elRect.width < 6 || elRect.height < 1) return null;

  if (kind === 'text') {
    try {
      const range = document.createRange();
      range.selectNodeContents(el);
      const rangeRect = range.getBoundingClientRect();
      if (rangeRect.width >= 6 && rangeRect.height >= 4) {
        const left = Math.max(elRect.left, rangeRect.left);
        const right = Math.min(elRect.right, rangeRect.right);
        if (right - left >= 6) {
          return new DOMRect(left, rangeRect.top, right - left, rangeRect.height);
        }
      }
    } catch {
      // Fallback to element rect below
    }
  }

  return elRect;
}

/**
 * Scans ONLY real visible homepage landmarks (footer hairline divider, headings,
 * Sun/Moon theme icon, and work project titles). Zero empty viewport-edge perches.
 */
function measurePerchSegments(): PerchSegment[] {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const segments: PerchSegment[] = [];

  const tagged = document.querySelectorAll<HTMLElement>('[data-bird-perch]');
  tagged.forEach((el) => {
    const id = el.dataset.birdPerch || '';
    const kind = (el.dataset.birdPerchKind as PerchKind | undefined) || 'text';
    if (!id) return;

    const rect = measureVisualRect(el, kind);
    if (!rect) return;

    // Must be cleanly visible inside the viewport with headroom for helicopter hovering
    if (
      rect.top < 46 ||
      rect.top > vh - 16 ||
      rect.right < 18 ||
      rect.left > vw - 18
    ) {
      return;
    }

    const selector = `[data-bird-perch="${id}"]`;

    if (kind === 'line') {
      const minX = clamp(rect.left + 16, 18, vw - 18);
      const maxX = clamp(rect.right - 16, minX, vw - 18);
      if (maxX - minX >= 24) {
        segments.push({
          id,
          kind,
          category: 'line',
          minX,
          maxX,
          y: rect.top + 0.5,
          allowHop: true,
          selector,
          edgeOffsetY: 0.5,
          el,
        });
      }
    } else if (kind === 'icon') {
      const centerX = clamp((rect.left + rect.right) * 0.5, 20, vw - 20);
      segments.push({
        id,
        kind,
        category: 'icon',
        minX: centerX,
        maxX: centerX,
        y: rect.top + 1,
        allowHop: false,
        selector,
        edgeOffsetY: 1,
        el,
      });
    } else {
      // Text perch: align feet right onto the top cap-height of the visible characters
      const inset = Math.min(7, rect.width * 0.22);
      const minX = clamp(rect.left + inset, 18, vw - 18);
      const maxX = clamp(rect.right - inset, minX, vw - 18);
      const isWorkTitle = id.startsWith('work-title-');
      const edgeOffsetY = id === 'work-heading' ? 2.5 : 3;

      segments.push({
        id,
        kind,
        category: isWorkTitle ? 'work' : 'heading',
        minX,
        maxX,
        y: rect.top + edgeOffsetY,
        allowHop: maxX - minX >= 46,
        selector,
        edgeOffsetY,
        el,
      });
    }
  });

  return segments;
}

interface AvoidPoint {
  x: number;
  y: number;
}

function pickRandomPerch(
  excludeId: string | null,
  preferNonWork = false,
  avoidPoint: AvoidPoint | null = null
): ActivePerch | null {
  const segments = measurePerchSegments();
  if (segments.length === 0) return null;

  let pool = segments.filter((s) => s.id !== excludeId);
  if (pool.length === 0) pool = segments;

  // Smart evasion: pick among the farthest visible perches away from the user's cursor/tap
  if (avoidPoint) {
    const scored = pool.map((seg) => {
      // Pick an x point along the segment biased away from the pointer's x
      let candidateX: number;
      if (seg.maxX > seg.minX) {
        const distLeft = Math.abs(seg.minX - avoidPoint.x);
        const distRight = Math.abs(seg.maxX - avoidPoint.x);
        const span = seg.maxX - seg.minX;
        if (distLeft >= distRight) {
          candidateX = randRange(seg.minX, seg.minX + Math.min(span, span * 0.42));
        } else {
          candidateX = randRange(seg.maxX - Math.min(span, span * 0.42), seg.maxX);
        }
      } else {
        candidateX = seg.minX;
      }

      const dist = Math.hypot(candidateX - avoidPoint.x, seg.y - avoidPoint.y);
      const verticalDelta = Math.abs(seg.y - avoidPoint.y);
      // Favor distant perches and genuine vertical elevation changes so evasion feels clever
      const score = dist + verticalDelta * 0.35 + randRange(0, 26);
      return { seg, candidateX, score };
    });

    scored.sort((a, b) => b.score - a.score);
    const topChoices = scored.slice(0, Math.min(3, scored.length));
    const pick = topChoices[Math.floor(Math.random() * topChoices.length)];
    return {
      id: pick.seg.id,
      kind: pick.seg.kind,
      x: pick.candidateX,
      y: pick.seg.y,
      minX: pick.seg.minX,
      maxX: pick.seg.maxX,
      allowHop: pick.seg.allowHop,
      selector: pick.seg.selector,
      edgeOffsetY: pick.seg.edgeOffsetY,
      el: pick.seg.el,
    };
  }

  if (preferNonWork) {
    const primary = pool.filter((s) => s.category !== 'work');
    if (primary.length > 0) {
      pool = primary;
    }
  } else {
    // Balance selection across categories (footer line, headings, theme icon, work titles)
    const categories = Array.from(new Set(pool.map((s) => s.category)));
    const pickedCategory =
      categories[Math.floor(Math.random() * categories.length)];
    const catPool = pool.filter((s) => s.category === pickedCategory);
    if (catPool.length > 0) {
      pool = catPool;
    }
  }

  const chosen = pool[Math.floor(Math.random() * pool.length)];
  const x =
    chosen.maxX > chosen.minX
      ? randRange(chosen.minX, chosen.maxX)
      : chosen.minX;

  return {
    id: chosen.id,
    kind: chosen.kind,
    x,
    y: chosen.y,
    minX: chosen.minX,
    maxX: chosen.maxX,
    allowHop: chosen.allowHop,
    selector: chosen.selector,
    edgeOffsetY: chosen.edgeOffsetY,
    el: chosen.el,
  };
}

export const PiedFlycatcher: React.FC<PiedFlycatcherProps> = React.memo(({
  theme,
  behindContent = false,
}) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const flipRef = useRef<SVGGElement | null>(null);
  const shadowRef = useRef<SVGEllipseElement | null>(null);
  const legsRef = useRef<SVGGElement | null>(null);
  const bodyRootRef = useRef<SVGGElement | null>(null);
  const tailRef = useRef<SVGGElement | null>(null);
  const farWingRef = useRef<SVGGElement | null>(null);
  const foldedWingRef = useRef<SVGGElement | null>(null);
  const nearWingRef = useRef<SVGGElement | null>(null);
  const headRef = useRef<SVGGElement | null>(null);
  const headSphereRef = useRef<SVGGElement | null>(null);
  const headProfileSkullRef = useRef<SVGGElement | null>(null);
  const headFaceRef = useRef<SVGGElement | null>(null);
  const upperBeakRef = useRef<SVGPathElement | null>(null);
  const lowerBeakRef = useRef<SVGPathElement | null>(null);
  const eyeOpenRef = useRef<SVGGElement | null>(null);
  const eyeCatchlightRef = useRef<SVGCircleElement | null>(null);
  const eyeBlinkRef = useRef<SVGLineElement | null>(null);
  const eyeHappyRef = useRef<SVGPathElement | null>(null);

  const chirpArcRefs = useRef<Array<SVGPathElement | null>>([null, null, null]);
  const cuddleEmoteRefs = useRef<Array<SVGPathElement | null>>([
    null,
    null,
    null,
    null,
  ]);
  const fleckRefs = useRef<Array<SVGEllipseElement | null>>([null, null]);

  const isDark = theme === 'dark';

  // Consistent 3D sculptural greyscale Pied Flycatcher lighting palette (unified overhead-front key light)
  const palette = isDark
    ? {
        // Dark plumage 3D dome stops (specular slate -> satin charcoal -> deep obsidian)
        darkHi: '#5A5D68',
        darkMid: '#30323A',
        darkDeep: '#17181D',
        darkFarHi: '#3B3D47',
        darkFarDeep: '#121317',
        darkRim: 'rgba(226, 234, 248, 0.36)',
        darkEdge: 'rgba(138, 146, 162, 0.34)',
        wingTip: '#121318',
        // White plumage 3D sphere stops (bright highlight -> warm ivory -> core shadow -> bounce rim)
        whiteHi: '#FFFFFF',
        whitePlumage: '#F1F2F4',
        whiteMid: '#DCDFE5',
        whiteShade: '#A9B0BC',
        whiteBounce: '#C8CDD8',
        whiteEdge: 'rgba(210, 218, 232, 0.28)',
        // Beak 3D cone stops
        beakTopHi: '#E8EBF0',
        beakTopLo: '#8D93A0',
        beakBotHi: '#7C8290',
        beakBotLo: '#4A4E58',
        // Depth-separated tubular legs
        legsNear: '#C2C7D1',
        legsFar: '#7E838F',
        legsHighlight: 'rgba(255, 255, 255, 0.42)',
        // Glossy 3D bead eye
        eyeCenter: '#07080A',
        eyeRim: '#2B303A',
        eyeCatchlight: '#FFFFFF',
        eyeBounce: 'rgba(196, 212, 236, 0.45)',
        // Occlusion & atmosphere
        aoShadow: 'rgba(6, 8, 12, 0.44)',
        chirpArc: '#D4D4D8',
        shadowCore: 'rgba(0, 0, 0, 0.62)',
        shadowMid: 'rgba(0, 0, 0, 0.28)',
      }
    : {
        // Dark plumage 3D dome stops (tuned for crisp sculptural contrast on frosted light paper)
        darkHi: '#4E525E',
        darkMid: '#26282F',
        darkDeep: '#111216',
        darkFarHi: '#32353E',
        darkFarDeep: '#0D0E12',
        darkRim: 'rgba(255, 255, 255, 0.42)',
        darkEdge: 'rgba(24, 24, 27, 0.28)',
        wingTip: '#0E0F12',
        // White plumage 3D sphere stops
        whiteHi: '#FFFFFF',
        whitePlumage: '#F7F8FA',
        whiteMid: '#E2E5EC',
        whiteShade: '#B4BBC8',
        whiteBounce: '#D6DCE6',
        whiteEdge: 'rgba(52, 58, 70, 0.28)',
        // Beak 3D cone stops
        beakTopHi: '#5B606E',
        beakTopLo: '#24272F',
        beakBotHi: '#353944',
        beakBotLo: '#16181E',
        // Depth-separated tubular legs
        legsNear: '#474B56',
        legsFar: '#2A2D35',
        legsHighlight: 'rgba(255, 255, 255, 0.3)',
        // Glossy 3D bead eye
        eyeCenter: '#060709',
        eyeRim: '#2D3340',
        eyeCatchlight: '#FFFFFF',
        eyeBounce: 'rgba(210, 224, 246, 0.5)',
        // Occlusion & atmosphere
        aoShadow: 'rgba(15, 20, 30, 0.34)',
        chirpArc: '#3F3F46',
        shadowCore: 'rgba(15, 20, 30, 0.26)',
        shadowMid: 'rgba(15, 20, 30, 0.1)',
      };

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastTime = performance.now();

    // Bird live kinematic & behavioral state (mutated directly in rAF for 60–120fps zero-re-render smoothness)
    const state = {
      mode: 'waiting' as BirdMode,
      modeTime: 0,
      modeDuration: 0.65,
      x: -40,
      y: Math.max(70, window.innerHeight * 0.24),
      dir: 1 as 1 | -1,

      // Flight curve parameters
      startX: -40,
      startY: Math.max(70, window.innerHeight * 0.24),
      ctrl1X: 0,
      ctrl1Y: 0,
      ctrl2X: 0,
      ctrl2Y: 0,
      destX: 0,
      destY: 0,

      // Active & target perch
      perch: null as ActivePerch | null,
      pendingPerch: null as ActivePerch | null,
      takeoffStartX: 0,
      takeoffStartY: 0,
      hoverHeight: 24,
      hoverSeed: 0,

      // Hop kinematics
      hopStartX: 0,
      hopEndX: 0,
      hopBaseY: 0,
      hopHeight: 11,
      hopsSinceFlight: 0,

      // Perched action scheduler
      perchTotalDuration: 7.0,
      perchElapsed: 0,
      subAction: 'idle' as PerchAction,
      subTime: 0,
      subDuration: 1.0,
      chirpSyllables: 2,
      chirpFiredCount: 0,
      peckCount: 2,
      preenCount: 5,
      fleckFiredCount: 0,

      // Signature Pied Flycatcher micro-quirks
      tailFlickTimer: 1.6,
      tailFlickProgress: 1,
      blinkTimer: 2.8,
      blinkProgress: 1,
      idleHeadTarget: 0,
      idleHeadTimer: 1.4,

      // Smoothed articulated channels
      facingScale: 1,
      headDir: 1 as 1 | -1,
      headFacingScale: 1,
      wingPhase: 0,
      wingSpread: 0,
      bodyPitch: 0,
      bodyBounceY: 0,
      headPitch: 0,
      headOffsetX: 0,
      headOffsetY: 0,
      eyeShiftX: 0,
      eyeShiftY: 0,
      beakOpen: 0,
      tailAngle: 0,
      tailFan: 1,
      legTuck: 0,
      wingRuffle: 0,
      shadowOpacity: 0,
      visibleOpacity: 0,

      // Click-to-fly cooldown, hover cuddle state & smart medium-range cursor gaze
      lastSpookAt: 0,
      ptrX: 0,
      ptrY: 0,
      ptrSeen: false,
      lastPtrMoveAt: 0,
      gazeHoldUntil: 0,
      gazeWeight: 0,
      gazeCuriousPhase: 0,
      lastTurnAt: 0,
      cuddleWeight: 0,
      cuddleEmitTimer: 0.14,
      cuddleStrokeEnergy: 0,
      cuddleStrokeDir: 0,
      cuddleSlotCursor: 0,
    };

    const chirpArcs: ChirpArcState[] = [
      { active: false, domHidden: true, age: 0, duration: 0.68, startX: 0, startY: 0, dir: 1, angle: -0.35 },
      { active: false, domHidden: true, age: 0, duration: 0.68, startX: 0, startY: 0, dir: 1, angle: -0.15 },
      { active: false, domHidden: true, age: 0, duration: 0.68, startX: 0, startY: 0, dir: 1, angle: -0.45 },
    ];

    const cuddleEmotes: CuddleEmoteState[] = [
      { active: false, domHidden: true, age: 0, duration: 1.05, startX: 0, startY: 0, driftX: 0, riseY: 18, swayAmp: 2.2, phase: 0 },
      { active: false, domHidden: true, age: 0, duration: 1.05, startX: 0, startY: 0, driftX: 0, riseY: 18, swayAmp: 2.2, phase: 0 },
      { active: false, domHidden: true, age: 0, duration: 1.05, startX: 0, startY: 0, driftX: 0, riseY: 18, swayAmp: 2.2, phase: 0 },
      { active: false, domHidden: true, age: 0, duration: 1.05, startX: 0, startY: 0, driftX: 0, riseY: 18, swayAmp: 2.2, phase: 0 },
    ];

    const flecks: FeatherFleckState[] = [
      { active: false, domHidden: true, age: 0, duration: 0.85, startX: 0, startY: 0, vx: 0, vy: 0 },
      { active: false, domHidden: true, age: 0, duration: 0.85, startX: 0, startY: 0, vx: 0, vy: 0 },
    ];

    const spawnChirpArc = () => {
      const slot = chirpArcs.find((a) => !a.active) || chirpArcs[0];
      // Beak tip in viewport coordinates relative to compact bird's foot anchor
      const beakLocalX = state.dir * 8.2;
      const beakLocalY = -15.4;
      slot.active = true;
      slot.domHidden = false;
      slot.age = 0;
      slot.duration = randRange(0.62, 0.78);
      slot.startX = state.x + beakLocalX;
      slot.startY = state.y + beakLocalY;
      slot.dir = state.dir;
      slot.angle = randRange(-0.42, -0.14);
    };

    const spawnFeatherFleck = () => {
      const slot = flecks.find((f) => !f.active) || flecks[0];
      slot.active = true;
      slot.domHidden = false;
      slot.age = 0;
      slot.duration = randRange(0.75, 1.05);
      slot.startX = state.x - state.dir * 1.8;
      slot.startY = state.y - 9.2;
      slot.vx = -state.dir * randRange(4, 10) + randRange(-2.5, 2.5);
      slot.vy = randRange(-6, -1.5);
    };

    const spawnCuddleEmote = () => {
      // Alternate cleanly across the 4 slots (hearts + upward warmth/purr arcs)
      const idx = state.cuddleSlotCursor % cuddleEmotes.length;
      state.cuddleSlotCursor += 1;
      const slot = cuddleEmotes[idx];
      slot.active = true;
      slot.domHidden = false;
      slot.age = 0;
      slot.duration = randRange(0.95, 1.25);
      slot.startX =
        state.x +
        state.facingScale * state.headFacingScale * randRange(0.5, 5.0) +
        randRange(-3, 3);
      slot.startY = state.y - randRange(18.5, 21.5);
      slot.driftX = randRange(-5.5, 5.5);
      slot.riseY = randRange(16, 23);
      slot.swayAmp = randRange(1.8, 3.2);
      slot.phase = Math.random() * Math.PI * 2;
    };

    const startFlightTo = (target: ActivePerch, fromOffscreen = false) => {
      state.perch = target;
      state.pendingPerch = null;
      state.hoverHeight = randRange(22, 29);
      state.hoverSeed = Math.random() * 100;

      if (fromOffscreen) {
        const enterFromLeft = Math.random() < 0.5;
        state.x = enterFromLeft ? -34 : window.innerWidth + 34;
        state.y = clamp(
          target.y - randRange(50, 120),
          40,
          window.innerHeight * 0.45
        );
      }

      state.startX = state.x;
      state.startY = state.y;

      // Hover spot gently above & slightly offset horizontally so it inspects before touching down
      const approachDir: 1 | -1 = target.x >= state.x ? 1 : -1;
      state.dir = approachDir;
      state.headDir = 1;
      if (fromOffscreen) {
        state.facingScale = approachDir;
        state.headFacingScale = 1;
      }
      state.destX = target.x - approachDir * randRange(3, 7);
      state.destY = target.y - state.hoverHeight;

      const dist = Math.hypot(state.destX - state.startX, state.destY - state.startY);
      const midX = (state.startX + state.destX) * 0.5;
      const archLift = clamp(dist * 0.28, 36, 115);
      const topY = Math.min(state.startY, state.destY) - archLift;

      // Sweeping, wide Bezier arc for unhurried, silky-smooth drifting flight
      state.ctrl1X = lerp(state.startX, midX, 0.62);
      state.ctrl1Y = clamp(topY + randRange(-8, 8), 26, window.innerHeight - 40);
      state.ctrl2X = lerp(midX, state.destX, 0.58);
      state.ctrl2Y = clamp(
        state.destY - randRange(22, 46),
        28,
        window.innerHeight - 40
      );

      state.mode = 'fly_to';
      state.modeTime = 0;
      state.modeDuration = clamp(dist / 135, 1.75, 3.25);
      state.hopsSinceFlight = 0;
    };

    const scheduleNextPerchSubAction = () => {
      if (state.subAction !== 'idle') {
        state.subAction = 'idle';
        state.subTime = 0;
        state.subDuration = randRange(0.75, 1.6);
        return;
      }

      const roll = Math.random();
      if (roll < 0.36) {
        state.subAction = 'chirp';
        state.subTime = 0;
        state.chirpSyllables = Math.random() < 0.65 ? 2 : 3;
        state.chirpFiredCount = 0;
        state.subDuration = state.chirpSyllables * 0.34 + 0.2;
      } else if (roll < 0.68) {
        state.subAction = 'peck';
        state.subTime = 0;
        state.peckCount = Math.random() < 0.5 ? 2 : 3;
        state.subDuration = state.peckCount * 0.36 + 0.22;
      } else {
        state.subAction = 'preen';
        state.subTime = 0;
        state.preenCount = Math.floor(randRange(4, 7));
        state.fleckFiredCount = 0;
        state.subDuration = 1.6 + state.preenCount * 0.14;
      }
    };

    const startTakeoffToRandom = (avoidPoint: AvoidPoint | null = null) => {
      const nextPerch = pickRandomPerch(
        state.perch?.id ?? null,
        false,
        avoidPoint
      );
      state.pendingPerch = nextPerch;
      state.takeoffStartX = state.x;
      state.takeoffStartY = state.y;
      if (nextPerch) {
        state.dir = nextPerch.x >= state.x ? 1 : -1;
      }
      state.headDir = 1;
      state.mode = 'takeoff';
      state.modeTime = 0;
      state.modeDuration = 0.42;
      state.subAction = 'idle';
    };

    const triggerClickFly = (pointerX: number, pointerY: number) => {
      if (prefersReducedMotion) return;

      const now = performance.now();
      if (now - state.lastSpookAt < 500) return;
      state.lastSpookAt = now;

      // Only launch from perched state on explicit click/tap
      if (state.mode === 'perched') {
        state.cuddleWeight = 0;
        startTakeoffToRandom({ x: pointerX, y: pointerY });
      }
    };

    let lastPtrX: number | null = null;
    let lastPtrY: number | null = null;

    const MEDIUM_GAZE_RANGE = 275;
    const CUDDLE_RADIUS = 38;

    const pointerPress = {
      active: false,
      x: 0,
      y: 0,
      dragged: false,
      hitBird: false,
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        if (
          pointerPress.active &&
          Math.hypot(e.clientX - pointerPress.x, e.clientY - pointerPress.y) > 10
        ) {
          pointerPress.dragged = true;
        }
        return;
      }

      const now = performance.now();
      let stepDist = 0;
      let moveDx = 0;

      if (lastPtrX !== null && lastPtrY !== null) {
        moveDx = e.clientX - lastPtrX;
        const moveDy = e.clientY - lastPtrY;
        stepDist = Math.hypot(moveDx, moveDy);
      }

      const isFirstMove = lastPtrX === null;
      lastPtrX = e.clientX;
      lastPtrY = e.clientY;

      state.ptrX = e.clientX;
      state.ptrY = e.clientY;
      state.ptrSeen = true;

      // Track active drags so dragging/selecting text never triggers flight or cuddle
      if (pointerPress.active) {
        if (Math.hypot(e.clientX - pointerPress.x, e.clientY - pointerPress.y) > 8) {
          pointerPress.dragged = true;
        }
        return;
      }

      // Hover never interferes with flying, hovering, or landing
      if (state.mode !== 'perched') return;

      const birdCenterY = state.y - 11;
      const dist = Math.hypot(state.x - e.clientX, birdCenterY - e.clientY);

      if (dist <= CUDDLE_RADIUS) {
        // Gentle petting stroke over her head/back increases warm cuddle response
        if (stepDist > 0.6) {
          state.cuddleStrokeEnergy = Math.min(
            1,
            state.cuddleStrokeEnergy + clamp(stepDist * 0.045, 0.05, 0.32)
          );
          if (Math.abs(moveDx) > 0.4) {
            state.cuddleStrokeDir = clamp(moveDx * 0.12, -1, 1);
          }
        }
        if (state.subAction !== 'idle') {
          state.subAction = 'idle';
          state.subTime = 0;
          state.subDuration = randRange(1.2, 2.0);
        }
        return;
      }

      if (isFirstMove || stepDist > 0.25) {
        state.lastPtrMoveAt = now;
        if (dist <= MEDIUM_GAZE_RANGE) {
          // Hold curious gaze briefly (~1.35s) after pointer movement pauses
          state.gazeHoldUntil = now + 1350;
          if (
            dist < 155 &&
            (state.subAction === 'preen' || state.subAction === 'peck')
          ) {
            state.subAction = 'idle';
            state.subTime = 0;
            state.subDuration = randRange(1.0, 1.8);
          }
        }
      }
    };

    const handlePointerLeave = () => {
      const now = performance.now();
      state.ptrSeen = false;
      state.gazeHoldUntil = Math.min(state.gazeHoldUntil, now + 320);
    };

    const handlePointerDown = (e: PointerEvent) => {
      const birdCenterY = state.y - 11;
      const dist = Math.hypot(e.clientX - state.x, e.clientY - birdCenterY);
      const hitDist = e.pointerType === 'touch' ? 54 : 44;

      pointerPress.active = true;
      pointerPress.x = e.clientX;
      pointerPress.y = e.clientY;
      pointerPress.dragged = false;
      pointerPress.hitBird = state.mode === 'perched' && dist <= hitDist;
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!pointerPress.active) return;
      const wasClickOnBird =
        pointerPress.hitBird &&
        !pointerPress.dragged &&
        Math.hypot(e.clientX - pointerPress.x, e.clientY - pointerPress.y) <= 10;

      pointerPress.active = false;
      pointerPress.hitBird = false;
      pointerPress.dragged = false;

      if (wasClickOnBird && state.mode === 'perched') {
        triggerClickFly(e.clientX, e.clientY);
      }
    };

    const handlePointerCancel = () => {
      pointerPress.active = false;
      pointerPress.hitBird = false;
      pointerPress.dragged = false;
    };

    let scrollSyncRafId = 0;
    let prevFacingScale = Number.NaN;
    let prevEyeState: 'open' | 'blink' | 'happy' | null = null;

    const syncPerchedElementPosition = () => {
      if (
        !state.perch ||
        (state.mode !== 'perched' && state.mode !== 'hop' && state.mode !== 'land')
      ) {
        return;
      }
      let el = state.perch.el;
      if (!el || !el.isConnected) {
        el = document.querySelector<HTMLElement>(state.perch.selector);
        state.perch.el = el;
      }
      if (!el) return;
      const rect = measureVisualRect(el, state.perch.kind);
      if (!rect) return;
      const targetY = rect.top + state.perch.edgeOffsetY;

      if (targetY < 42 || targetY > window.innerHeight - 12) {
        if (state.mode === 'perched') {
          startTakeoffToRandom();
        }
        return;
      }

      state.perch.y = targetY;
      if (state.mode === 'perched') {
        state.y = targetY;
      } else if (state.mode === 'hop') {
        state.hopBaseY = targetY;
      }
    };

    const scheduleScrollSync = () => {
      if (scrollSyncRafId) return;
      scrollSyncRafId = requestAnimationFrame(() => {
        scrollSyncRafId = 0;
        syncPerchedElementPosition();
      });
    };

    const handleResize = () => {
      if (state.mode === 'perched') {
        const nextPerch = pickRandomPerch(null, true);
        if (!nextPerch) return;
        if (prefersReducedMotion) {
          state.perch = nextPerch;
          state.x = nextPerch.x;
          state.y = nextPerch.y;
        } else {
          startFlightTo(nextPerch, false);
        }
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('pointercancel', handlePointerCancel, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('scroll', scheduleScrollSync, {
      passive: true,
      capture: true,
    });

    // Reduced-motion mode: calmly perched on a visible real landmark
    if (prefersReducedMotion) {
      const initialPerch = pickRandomPerch(null, true);
      if (initialPerch) {
        state.perch = initialPerch;
        state.x = initialPerch.x;
        state.y = initialPerch.y;
        state.dir = initialPerch.x < window.innerWidth * 0.5 ? 1 : -1;
        state.facingScale = state.dir;
        state.mode = 'perched';
        state.visibleOpacity = 1;
        state.shadowOpacity = 1;
        state.subAction = 'idle';
        state.subDuration = 3.2;
        state.perchTotalDuration = 999999;
      }
    }

    const renderFrame = (now: number) => {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      const rawDtSec = (now - lastTime) / 1000;
      lastTime = now;
      const dt = clamp(rawDtSec, 0.004, 0.045);

      state.modeTime += dt;
      state.cuddleStrokeEnergy = Math.max(0, state.cuddleStrokeEnergy - dt * 1.6);
      state.cuddleStrokeDir = lerp(state.cuddleStrokeDir, 0, 1 - Math.exp(-4.5 * dt));

      // Natural eye blinking
      state.blinkTimer -= dt;
      if (state.blinkTimer <= 0) {
        state.blinkProgress = 0;
        state.blinkTimer = randRange(2.4, 5.4);
      }
      if (state.blinkProgress < 1) {
        state.blinkProgress = Math.min(1, state.blinkProgress + dt / 0.14);
      }

      let targetWingSpread = 0;
      let targetBodyPitch = 0;
      let targetBodyBounceY = 0;
      let targetHeadPitch = 0;
      let targetHeadOffsetX = 0;
      let targetHeadOffsetY = 0;
      let targetEyeShiftX = 0;
      let targetEyeShiftY = 0;
      let targetBeakOpen = 0;
      let targetTailAngle = 0;
      let targetTailFan = 1;
      let targetLegTuck = 0;
      let targetWingRuffle = 0;
      let targetShadow = 0;
      let wingFreq = 0;

      // Decay cursor attention & cuddle state smoothly whenever not perched
      if (state.mode !== 'perched') {
        state.gazeWeight = lerp(state.gazeWeight, 0, 1 - Math.exp(-8 * dt));
        state.cuddleWeight = lerp(state.cuddleWeight, 0, 1 - Math.exp(-10 * dt));
        state.headDir = 1;
      }

      if (state.mode === 'waiting') {
        state.visibleOpacity = 0;
        if (state.modeTime >= state.modeDuration) {
          const firstPerch = pickRandomPerch(null, true);
          if (firstPerch) {
            startFlightTo(firstPerch, true);
          } else {
            state.modeTime = 0;
            state.modeDuration = 0.5;
          }
        }
      } else if (state.mode === 'fly_to') {
        state.visibleOpacity = Math.min(1, state.visibleOpacity + dt * 3.2);
        const u = clamp(state.modeTime / state.modeDuration, 0, 1);
        const t = easeSmoothFlight(u);
        const inv = 1 - t;

        const bx =
          inv * inv * inv * state.startX +
          3 * inv * inv * t * state.ctrl1X +
          3 * inv * t * t * state.ctrl2X +
          t * t * t * state.destX;
        const by =
          inv * inv * inv * state.startY +
          3 * inv * inv * t * state.ctrl1Y +
          3 * inv * t * t * state.ctrl2Y +
          t * t * t * state.destY;

        const undulate = Math.sin(u * Math.PI * 2.2) * 3.4 * Math.sin(u * Math.PI);
        const prevX = state.x;
        const prevY = state.y;
        state.x = bx;
        state.y = by + undulate;

        const vx = state.x - prevX;
        const vy = state.y - prevY;
        if (Math.abs(vx) > 0.08) {
          state.dir = vx >= 0 ? 1 : -1;
        }

        const glideWindow = u > 0.3 && u < 0.58;
        wingFreq = glideWindow ? 1.1 : 5.4;
        targetWingSpread = glideWindow ? 0.62 : 1.0;
        const slopePitch = clamp((vy / (Math.abs(vx) + 1.0)) * 20, -16, 18);
        targetBodyPitch = slopePitch + 6;
        targetHeadPitch = u > 0.72 ? lerp(0, 18, (u - 0.72) / 0.28) : -3;
        targetTailAngle = -5 + slopePitch * 0.18;
        targetTailFan = 1.08;
        targetLegTuck = 1;
        targetShadow = 0;

        if (u >= 1) {
          // Calm helicopter hover & downward stare before landing on the text/line/icon
          state.mode = 'hover_inspect';
          state.modeTime = 0;
          state.modeDuration = randRange(1.45, 2.05);
          if (state.perch) {
            state.dir = state.perch.x >= state.x ? 1 : -1;
          }
        }
      } else if (state.mode === 'hover_inspect') {
        state.visibleOpacity = 1;
        const u = clamp(state.modeTime / state.modeDuration, 0, 1);
        const perch = state.perch;

        if (perch) {
          const hoverBobY = Math.sin(state.modeTime * 4.2 + state.hoverSeed) * 1.9;
          const hoverDriftX = Math.cos(state.modeTime * 2.4 + state.hoverSeed) * 1.4;
          const targetHoverX = perch.x - state.dir * 2.2 + hoverDriftX;
          const targetHoverY = perch.y - state.hoverHeight + hoverBobY;

          state.x = lerp(state.x, targetHoverX, 1 - Math.exp(-4.5 * dt));
          state.y = lerp(state.y, targetHoverY, 1 - Math.exp(-4.5 * dt));
        }

        // Smooth, unhurried helicopter wingbeats + downward inspection stare
        wingFreq = 10.2;
        targetWingSpread = 1.0;
        targetBodyPitch = -10 + Math.sin(state.modeTime * 4.2) * 2.0;
        const stareTilt = Math.sin(u * Math.PI * 2) * 4.2;
        targetHeadPitch = 28 + stareTilt;
        targetHeadOffsetX = 1.2;
        targetHeadOffsetY = 1.4;
        targetTailAngle = 18 + Math.sin(state.modeTime * 8.2) * 2.2;
        targetTailFan = 1.24;
        targetLegTuck = u > 0.72 ? lerp(0.85, 0.25, (u - 0.72) / 0.28) : 0.85;
        targetShadow = 0.2 * u;

        if (u >= 1) {
          state.mode = 'land';
          state.modeTime = 0;
          state.modeDuration = 0.64;
          state.startX = state.x;
          state.startY = state.y;
          syncPerchedElementPosition();
        }
      } else if (state.mode === 'land') {
        const u = clamp(state.modeTime / state.modeDuration, 0, 1);
        const eased = easeOutCubic(u);
        const perch = state.perch;

        if (perch) {
          state.x = lerp(state.startX, perch.x, eased);
          state.y = lerp(state.startY, perch.y, eased);
        }

        wingFreq = u < 0.65 ? 8.2 : 2.2;
        targetWingSpread = u < 0.55 ? 0.92 : lerp(0.92, 0, (u - 0.55) / 0.45);
        targetBodyPitch = lerp(-12, 3, eased);
        targetBodyBounceY = u > 0.7 ? Math.sin(((u - 0.7) / 0.3) * Math.PI) * 2.2 : 0;
        targetHeadPitch = lerp(22, 0, eased);
        targetTailAngle = lerp(16, -4, eased);
        targetTailFan = lerp(1.18, 1.0, eased);
        targetLegTuck = lerp(0.3, 0, eased);
        targetShadow = lerp(0.2, 1.0, eased);

        if (u >= 1) {
          state.mode = 'perched';
          state.modeTime = 0;
          state.perchElapsed = 0;
          state.perchTotalDuration = randRange(5.4, 9.4);
          state.subAction = 'idle';
          state.subTime = 0;
          state.subDuration = randRange(0.75, 1.3);
          state.tailFlickTimer = randRange(0.5, 1.4);
          if (perch) {
            state.x = perch.x;
            state.y = perch.y;
          }
        }
      } else if (state.mode === 'perched') {
        state.visibleOpacity = 1;
        state.perchElapsed += dt;
        state.subTime += dt;
        targetShadow = 1;
        targetWingSpread = 0;
        targetLegTuck = 0;

        const breath = Math.sin(now * 0.0032) * 0.7;
        targetBodyBounceY = breath;

        // Signature Pied Flycatcher quick upward tail-flick
        state.tailFlickTimer -= dt;
        if (state.tailFlickTimer <= 0 && state.subAction === 'idle') {
          state.tailFlickProgress = 0;
          state.tailFlickTimer = randRange(1.8, 3.8);
        }
        if (state.tailFlickProgress < 1) {
          state.tailFlickProgress = Math.min(1, state.tailFlickProgress + dt / 0.24);
          const flickWave = Math.sin(state.tailFlickProgress * Math.PI);
          targetTailAngle = -15 * flickWave;
          targetWingRuffle = 0.2 * flickWave;
        }

        // Hover cuddling emotion & head-only medium-range cursor gaze evaluation
        let gazeHeadPitch = 0;
        let gazeHeadOffsetX = 0;
        let gazeHeadOffsetY = 0;
        let gazeEyeX = 0;
        let gazeEyeY = 0;

        const ptrDist = state.ptrSeen
          ? Math.hypot(state.ptrX - state.x, state.ptrY - (state.y - 11))
          : Infinity;
        const isCuddleHover =
          state.ptrSeen &&
          !pointerPress.active &&
          ptrDist <= CUDDLE_RADIUS;

        const targetCuddle = isCuddleHover ? 1 : 0;
        const cuddleRate = targetCuddle > state.cuddleWeight ? 8.5 : 4.2;
        state.cuddleWeight = lerp(
          state.cuddleWeight,
          targetCuddle,
          1 - Math.exp(-cuddleRate * dt)
        );

        if (isCuddleHover) {
          // Keep her sitting cozily while being cuddled (no random takeoff mid-cuddle)
          if (state.perchElapsed > state.perchTotalDuration - 1.5) {
            state.perchElapsed = state.perchTotalDuration - 1.5;
          }
          // Emit delicate floating cuddle emotion waves (hearts & warmth arcs)
          state.cuddleEmitTimer -= dt * (1 + state.cuddleStrokeEnergy * 0.65);
          if (state.cuddleEmitTimer <= 0) {
            spawnCuddleEmote();
            state.cuddleEmitTimer = randRange(0.56, 0.78);
          }
        } else {
          // Ready to emit almost immediately the next time she's hovered
          state.cuddleEmitTimer = Math.min(state.cuddleEmitTimer, 0.14);
        }

        if (!prefersReducedMotion && state.ptrSeen && !isCuddleHover) {
          const inRange = ptrDist <= MEDIUM_GAZE_RANGE;
          const isMovingOrLingering = now <= state.gazeHoldUntil;
          const rangeFade = inRange
            ? clamp((MEDIUM_GAZE_RANGE - ptrDist) / 55, 0, 1)
            : 0;
          const targetGazeWeight =
            inRange && isMovingOrLingering ? rangeFade : 0;

          // Responsive rise when noticing cursor, gentle unhurried release after linger
          const gazeRate = targetGazeWeight > state.gazeWeight ? 9.5 : 3.2;
          state.gazeWeight = lerp(
            state.gazeWeight,
            targetGazeWeight,
            1 - Math.exp(-gazeRate * dt)
          );

          if (state.gazeWeight > 0.015) {
            const headAnchorX = state.x + state.facingScale * 3.1;
            const headAnchorY = state.y - 14.2;
            const ptrDx = state.ptrX - headAnchorX;
            const ptrDy = state.ptrY - headAnchorY;

            // Rotate ONLY the head horizontally toward the cursor (never flip or rotate the body)
            if (
              state.subAction === 'idle' &&
              inRange &&
              isMovingOrLingering &&
              now - state.lastTurnAt > 200
            ) {
              const localHorizOffset = ptrDx * state.dir;
              if (localHorizOffset > 20 && state.headDir === -1) {
                state.headDir = 1;
                state.lastTurnAt = now;
              } else if (localHorizOffset < -20 && state.headDir === 1) {
                state.headDir = -1;
                state.lastTurnAt = now;
              }
            }

            const forwardDist = Math.max(28, Math.abs(ptrDx));
            const rawAngleDeg =
              (Math.atan2(ptrDy, forwardDist) * 180) / Math.PI;

            const timeSinceMove = now - state.lastPtrMoveAt;
            const isLingering = timeSinceMove > 200 && isMovingOrLingering;
            if (isLingering) {
              state.gazeCuriousPhase += dt * 3.0;
            } else {
              state.gazeCuriousPhase = lerp(
                state.gazeCuriousPhase,
                0,
                1 - Math.exp(-5.5 * dt)
              );
            }
            // Subtle curious micro-head-cock while holding gaze on a resting cursor
            const lingerCock = isLingering
              ? Math.sin(state.gazeCuriousPhase) * 3.2
              : 0;

            gazeHeadPitch = clamp(rawAngleDeg * 0.85, -36, 28) + lingerCock;
            const upFactor = clamp(-gazeHeadPitch / 36, 0, 1);
            const downFactor = clamp(gazeHeadPitch / 28, 0, 1);

            gazeHeadOffsetX = 0.7 - upFactor * 0.45 + downFactor * 0.55;
            gazeHeadOffsetY = -upFactor * 1.1 + downFactor * 0.65;
            gazeEyeX = clamp(
              (ptrDx * state.dir * state.headDir) / 145,
              -0.35,
              0.55
            );
            gazeEyeY = clamp(ptrDy / 145, -0.55, 0.55);

            // Pause auto-departure while actively watching a moving cursor
            if (
              state.gazeWeight > 0.55 &&
              state.perchElapsed > state.perchTotalDuration - 1.2
            ) {
              state.perchElapsed = state.perchTotalDuration - 1.2;
            }
          }
        } else {
          state.gazeWeight = lerp(state.gazeWeight, 0, 1 - Math.exp(-6 * dt));
        }

        // Gently return head to forward-facing when not watching the cursor or during perched actions
        if (
          state.subAction !== 'idle' ||
          (state.gazeWeight < 0.08 && state.cuddleWeight < 0.15)
        ) {
          state.headDir = 1;
        }

        if (state.subAction === 'idle') {
          state.idleHeadTimer -= dt;
          if (state.idleHeadTimer <= 0) {
            state.idleHeadTarget = randRange(-9, 10);
            state.idleHeadTimer = randRange(0.85, 1.9);
          }
          const w = state.gazeWeight;
          let idlePitch = lerp(state.idleHeadTarget, gazeHeadPitch, w);
          let idleHeadX = lerp(0, gazeHeadOffsetX, w);
          let idleHeadY = lerp(0, gazeHeadOffsetY, w);
          let idleBodyPitch = 0;
          let idleBodyY = breath;
          let idleTail =
            state.tailFlickProgress >= 1 ? 0 : targetTailAngle;

          // Blend warm, content cuddling body language on hover
          const cw = state.cuddleWeight;
          if (cw > 0.005) {
            const nuzzleSway = Math.sin(now * 0.0062) * 5.2;
            const purrBounce = Math.sin(now * 0.009) * 0.45;
            const cuddleHeadPitch = -9.5 + nuzzleSway + state.cuddleStrokeDir * 4.5;
            const cuddleHeadX = -0.7 + Math.sin(now * 0.0062) * 0.45;
            const cuddleHeadY = 1.05 + Math.cos(now * 0.0062) * 0.35;
            const cuddleBodyPitch = 4.2 + Math.sin(now * 0.0048) * 2.0;
            const cuddleBodyY = 1.45 + purrBounce;
            const cuddleTail = 4.5 + Math.sin(now * 0.0072) * 3.4;
            const cuddleRuffle =
              0.42 +
              Math.sin(now * 0.011) * 0.14 +
              state.cuddleStrokeEnergy * 0.28;

            idlePitch = lerp(idlePitch, cuddleHeadPitch, cw);
            idleHeadX = lerp(idleHeadX, cuddleHeadX, cw);
            idleHeadY = lerp(idleHeadY, cuddleHeadY, cw);
            idleBodyPitch = lerp(idleBodyPitch, cuddleBodyPitch, cw);
            idleBodyY = lerp(idleBodyY, cuddleBodyY, cw);
            idleTail = lerp(idleTail, cuddleTail, cw);
            targetWingRuffle = Math.max(targetWingRuffle, cuddleRuffle * cw);
          }

          targetHeadPitch = idlePitch;
          targetHeadOffsetX = idleHeadX;
          targetHeadOffsetY = idleHeadY;
          targetBodyPitch = idleBodyPitch;
          targetBodyBounceY = idleBodyY;
          targetTailAngle = idleTail;
          targetEyeShiftX = lerp(0, gazeEyeX, w * (1 - cw));
          targetEyeShiftY = lerp(0, gazeEyeY, w * (1 - cw));
        } else if (state.subAction === 'chirp') {
          const syllableLen = 0.34;
          const sIdx = Math.floor(state.subTime / syllableLen);
          const sLocal = (state.subTime % syllableLen) / syllableLen;

          if (sIdx < state.chirpSyllables) {
            const noteEnv = Math.sin(clamp(sLocal / 0.65, 0, 1) * Math.PI);
            targetHeadPitch = -19 * noteEnv - 5;
            targetBodyPitch = -4 * noteEnv;
            targetBeakOpen = 21 * noteEnv;
            targetTailAngle = 6 * noteEnv;

            if (sIdx >= state.chirpFiredCount && sLocal > 0.14) {
              state.chirpFiredCount = sIdx + 1;
              spawnChirpArc();
            }
          }
        } else if (state.subAction === 'peck') {
          const peckLen = 0.36;
          const pIdx = Math.floor(state.subTime / peckLen);
          const pLocal = (state.subTime % peckLen) / peckLen;

          if (pIdx < state.peckCount) {
            const dip =
              pLocal < 0.38
                ? easeInOutCubic(pLocal / 0.38)
                : pLocal < 0.56
                ? 1
                : 1 - easeOutCubic((pLocal - 0.56) / 0.44);
            targetBodyPitch = 28 * dip;
            targetBodyBounceY = 2.6 * dip;
            targetHeadPitch = 40 * dip;
            targetHeadOffsetX = 2.6 * dip;
            targetHeadOffsetY = 3.2 * dip;
            targetBeakOpen = pLocal > 0.35 && pLocal < 0.54 ? 6 : 0;
            targetTailAngle = -14 * dip;
          }
        } else if (state.subAction === 'preen') {
          const u = clamp(state.subTime / state.subDuration, 0, 1);
          const tuckIn =
            u < 0.16
              ? easeInOutCubic(u / 0.16)
              : u > 0.84
              ? 1 - easeInOutCubic((u - 0.84) / 0.16)
              : 1;

          const pokeWave =
            u >= 0.14 && u <= 0.82
              ? Math.sin(((u - 0.14) / 0.68) * Math.PI * state.preenCount * 2)
              : 0;
          const pokeAmt = Math.max(0, pokeWave);

          targetBodyPitch = 10 * tuckIn;
          targetHeadPitch = 52 * tuckIn + pokeAmt * 11;
          targetHeadOffsetX = -6.8 * tuckIn - pokeAmt * 1.4;
          targetHeadOffsetY = 5.4 * tuckIn + pokeAmt * 1.5;
          targetBeakOpen = pokeAmt * 9;
          targetWingRuffle = tuckIn * (0.45 + pokeAmt * 0.65);
          targetTailAngle = -6 * tuckIn;

          if (u > 0.34 && state.fleckFiredCount === 0) {
            state.fleckFiredCount = 1;
            spawnFeatherFleck();
          } else if (u > 0.64 && state.fleckFiredCount === 1 && Math.random() < 0.65) {
            state.fleckFiredCount = 2;
            spawnFeatherFleck();
          }

          if (u > 0.85) {
            const shake = Math.sin((u - 0.85) * 90) * (1 - (u - 0.85) / 0.15);
            targetWingRuffle = Math.abs(shake) * 0.8;
            targetBodyPitch += shake * 5;
          }
        }

        if (state.subTime >= state.subDuration) {
          if (state.cuddleWeight > 0.18) {
            // Stay cozily in idle cuddle posture while hovered
            state.subAction = 'idle';
            state.subTime = 0;
            state.subDuration = 1.0;
          } else if (
            !prefersReducedMotion &&
            state.perchElapsed >= state.perchTotalDuration &&
            state.subAction === 'idle'
          ) {
            startTakeoffToRandom();
          } else {
            scheduleNextPerchSubAction();
          }
        }
      } else if (state.mode === 'hop') {
        const u = clamp(state.modeTime / state.modeDuration, 0, 1);
        state.x = lerp(state.hopStartX, state.hopEndX, easeInOutCubic(u));
        const arc = Math.sin(u * Math.PI);
        state.y = state.hopBaseY - arc * state.hopHeight;

        wingFreq = 13;
        targetWingSpread = arc > 0.15 ? 0.58 * arc : 0;
        targetBodyPitch = (u < 0.5 ? -8 : 6) * arc;
        targetTailAngle = -10 * arc;
        targetLegTuck = 0.45 * arc;
        targetShadow = 1 - arc * 0.65;

        if (u >= 1) {
          state.x = state.hopEndX;
          state.y = state.hopBaseY;
          state.mode = 'perched';
          state.modeTime = 0;
          state.subAction = 'idle';
          state.subTime = 0;
          state.subDuration = randRange(0.55, 1.1);
          state.tailFlickProgress = 0;
        }
      } else if (state.mode === 'takeoff') {
        const u = clamp(state.modeTime / state.modeDuration, 0, 1);
        const crouch = u < 0.38 ? Math.sin((u / 0.38) * Math.PI) : 0;
        const lift = u >= 0.38 ? easeInOutSine((u - 0.38) / 0.62) : 0;

        targetBodyBounceY = crouch * 3.0;
        targetBodyPitch = crouch * 13 - lift * 13;
        targetWingSpread = lift * 0.95;
        wingFreq = 7.2;
        targetLegTuck = lift * 0.65;
        targetShadow = 1 - lift;

        // Smooth continuous upward & forward lift toward the pre-selected next perch
        state.x = state.takeoffStartX + state.dir * lift * 10;
        state.y = state.takeoffStartY - lift * 14;

        if (u >= 1) {
          const nextPerch =
            state.pendingPerch || pickRandomPerch(state.perch?.id ?? null, false);
          if (nextPerch) {
            startFlightTo(nextPerch, false);
          } else {
            state.mode = 'waiting';
            state.modeTime = 0;
            state.modeDuration = 0.6;
          }
        }
      }

      const fastSmooth = 1 - Math.exp(-13 * dt);
      const headSmooth = 1 - Math.exp(-14.5 * dt);
      const medSmooth = 1 - Math.exp(-8.5 * dt);
      const turnSmooth = 1 - Math.exp(-13.5 * dt);
      const headTurnSmooth = 1 - Math.exp(-12.5 * dt);

      // Smooth damped body horizontal facing scale (only changes on flight/takeoff, never for cursor gaze)
      if (Math.abs(state.facingScale - state.dir) < 0.004) {
        state.facingScale = state.dir;
      } else {
        state.facingScale = lerp(state.facingScale, state.dir, turnSmooth);
      }
      const turnMidLift = (1 - Math.abs(state.facingScale)) * -1.15;

      // Smooth damped head-only horizontal yaw scale (1 = forward with body, -1 = looking over shoulder)
      if (Math.abs(state.headFacingScale - state.headDir) < 0.004) {
        state.headFacingScale = state.headDir;
      } else {
        state.headFacingScale = lerp(
          state.headFacingScale,
          state.headDir,
          headTurnSmooth
        );
      }

      state.wingPhase += dt * wingFreq * Math.PI * 2;
      state.wingSpread = lerp(state.wingSpread, targetWingSpread, fastSmooth);
      state.bodyPitch = lerp(state.bodyPitch, targetBodyPitch, medSmooth);
      state.bodyBounceY = lerp(
        state.bodyBounceY,
        targetBodyBounceY + turnMidLift,
        fastSmooth
      );
      state.headPitch = lerp(state.headPitch, targetHeadPitch, headSmooth);
      state.headOffsetX = lerp(state.headOffsetX, targetHeadOffsetX, headSmooth);
      state.headOffsetY = lerp(state.headOffsetY, targetHeadOffsetY, headSmooth);
      state.eyeShiftX = lerp(state.eyeShiftX, targetEyeShiftX, headSmooth);
      state.eyeShiftY = lerp(state.eyeShiftY, targetEyeShiftY, headSmooth);
      state.beakOpen = lerp(state.beakOpen, targetBeakOpen, fastSmooth);
      state.tailAngle = lerp(state.tailAngle, targetTailAngle, fastSmooth);
      state.tailFan = lerp(state.tailFan, targetTailFan, medSmooth);
      state.legTuck = lerp(state.legTuck, targetLegTuck, medSmooth);
      state.wingRuffle = lerp(state.wingRuffle, targetWingRuffle, fastSmooth);
      state.shadowOpacity = lerp(state.shadowOpacity, targetShadow, medSmooth);

      const flapSin = Math.sin(state.wingPhase);
      const nearFlapDeg = flapSin * 46 - 14;
      const farFlapDeg = flapSin * 42 - 22;
      const nearWingScaleY = 0.55 + Math.abs(Math.cos(state.wingPhase * 0.5)) * 0.55;

      if (rootRef.current) {
        const tx = state.x - FOOT_OFFSET_X;
        const ty = state.y - FOOT_OFFSET_Y;
        rootRef.current.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
        rootRef.current.style.opacity = state.visibleOpacity.toFixed(3);
      }

      if (
        flipRef.current &&
        (Number.isNaN(prevFacingScale) ||
          Math.abs(state.facingScale - prevFacingScale) > 0.0015)
      ) {
        prevFacingScale = state.facingScale;
        if (state.facingScale === 1) {
          flipRef.current.setAttribute('transform', '');
        } else if (state.facingScale === -1) {
          flipRef.current.setAttribute('transform', 'translate(80 0) scale(-1 1)');
        } else {
          // Keep a subtle minimum width through the turn midpoint so the bird pivots smoothly
          const renderScaleX =
            Math.abs(state.facingScale) < 0.12
              ? state.facingScale >= 0
                ? 0.12
                : -0.12
              : state.facingScale;
          flipRef.current.setAttribute(
            'transform',
            `translate(40 0) scale(${renderScaleX.toFixed(3)} 1) translate(-40 0)`
          );
        }
      }

      if (shadowRef.current) {
        shadowRef.current.style.opacity = state.shadowOpacity.toFixed(3);
        const shadowScale = 0.72 + state.shadowOpacity * 0.28;
        shadowRef.current.setAttribute('rx', (10.5 * shadowScale).toFixed(2));
      }

      if (legsRef.current) {
        const legRot = state.legTuck * 38;
        const legScaleY = 1 - state.legTuck * 0.42;
        const legY = -state.legTuck * 5;
        legsRef.current.setAttribute(
          'transform',
          `translate(0 ${legY.toFixed(2)}) rotate(${legRot.toFixed(2)} 40 49) scale(1 ${legScaleY.toFixed(3)})`
        );
        legsRef.current.style.opacity = (1 - state.legTuck * 0.7).toFixed(3);
      }

      if (bodyRootRef.current) {
        bodyRootRef.current.setAttribute(
          'transform',
          `translate(0 ${state.bodyBounceY.toFixed(2)}) rotate(${state.bodyPitch.toFixed(2)} 40 42)`
        );
      }

      if (tailRef.current) {
        tailRef.current.setAttribute(
          'transform',
          `translate(30 44) rotate(${state.tailAngle.toFixed(2)}) scale(1 ${state.tailFan.toFixed(3)}) translate(-30 -44)`
        );
      }

      const openAlpha = clamp(state.wingSpread * 1.25, 0, 1);
      const foldedAlpha = clamp(1 - state.wingSpread * 1.4, 0, 1);

      if (farWingRef.current) {
        farWingRef.current.style.opacity = (openAlpha * 0.88).toFixed(3);
        farWingRef.current.setAttribute(
          'transform',
          `translate(40 35) rotate(${farFlapDeg.toFixed(2)}) scale(1 ${nearWingScaleY.toFixed(3)}) translate(-40 -35)`
        );
      }

      if (foldedWingRef.current) {
        foldedWingRef.current.style.opacity = foldedAlpha.toFixed(3);
        const ruffleRot = -state.wingRuffle * 7.5;
        const ruffleY = -state.wingRuffle * 1.1;
        foldedWingRef.current.setAttribute(
          'transform',
          `translate(0 ${ruffleY.toFixed(2)}) rotate(${ruffleRot.toFixed(2)} 39 37)`
        );
      }

      if (nearWingRef.current) {
        nearWingRef.current.style.opacity = openAlpha.toFixed(3);
        nearWingRef.current.setAttribute(
          'transform',
          `translate(40 37) rotate(${nearFlapDeg.toFixed(2)}) scale(1 ${nearWingScaleY.toFixed(3)}) translate(-40 -37)`
        );
      }

      if (headRef.current) {
        const hs = state.headFacingScale;
        const absHs = Math.abs(hs);
        const effHeadX = state.headOffsetX * hs;
        headRef.current.setAttribute(
          'transform',
          `translate(${effHeadX.toFixed(2)} ${state.headOffsetY.toFixed(2)})`
        );

        // Keep full 3D spherical cranium volume while turning smoothly past front-view
        const sphereAlpha = clamp(1 - (absHs - 0.14) / 0.74, 0, 1);
        const profileSkullAlpha = clamp((absHs - 0.16) / 0.54, 0, 1);
        const faceScaleX = absHs < 0.14 ? (hs >= 0 ? 0.14 : -0.14) : hs;

        if (headSphereRef.current) {
          headSphereRef.current.style.opacity = sphereAlpha.toFixed(3);
          const sphereTiltY = state.headPitch * 0.038;
          headSphereRef.current.setAttribute(
            'transform',
            `translate(0 ${sphereTiltY.toFixed(2)})`
          );
        }

        const profileTransform = `translate(47.8 30) scale(${hs.toFixed(3)} 1) rotate(${state.headPitch.toFixed(2)}) translate(-47.8 -30)`;
        if (headProfileSkullRef.current) {
          headProfileSkullRef.current.style.opacity = profileSkullAlpha.toFixed(3);
          headProfileSkullRef.current.setAttribute('transform', profileTransform);
        }

        if (headFaceRef.current) {
          headFaceRef.current.setAttribute(
            'transform',
            `translate(47.8 30) scale(${faceScaleX.toFixed(3)} 1) rotate(${state.headPitch.toFixed(2)}) translate(-47.8 -30)`
          );
        }
      }

      if (upperBeakRef.current && lowerBeakRef.current) {
        upperBeakRef.current.setAttribute(
          'transform',
          `rotate(${(-state.beakOpen * 0.34).toFixed(2)} 54.5 27.6)`
        );
        lowerBeakRef.current.setAttribute(
          'transform',
          `rotate(${(state.beakOpen * 0.85).toFixed(2)} 54.2 28.6)`
        );
      }

      if (eyeCatchlightRef.current) {
        eyeCatchlightRef.current.setAttribute(
          'cx',
          (51.1 + state.eyeShiftX).toFixed(2)
        );
        eyeCatchlightRef.current.setAttribute(
          'cy',
          (25.5 + state.eyeShiftY).toFixed(2)
        );
      }

      const eyeState: 'open' | 'blink' | 'happy' =
        state.cuddleWeight > 0.35
          ? 'happy'
          : state.blinkProgress < 0.72
          ? 'blink'
          : 'open';
      if (
        eyeState !== prevEyeState &&
        eyeOpenRef.current &&
        eyeBlinkRef.current &&
        eyeHappyRef.current
      ) {
        prevEyeState = eyeState;
        eyeOpenRef.current.style.opacity = eyeState === 'open' ? '1' : '0';
        eyeBlinkRef.current.style.opacity = eyeState === 'blink' ? '1' : '0';
        eyeHappyRef.current.style.opacity = eyeState === 'happy' ? '1' : '0';
      }

      // Scaled visual monochrome chirp arcs
      for (let i = 0; i < chirpArcs.length; i++) {
        const arc = chirpArcs[i];
        const el = chirpArcRefs.current[i];
        if (!el) continue;

        if (!arc.active) {
          if (!arc.domHidden) {
            arc.domHidden = true;
            el.style.opacity = '0';
          }
          continue;
        }

        arc.age += dt;
        const p = arc.age / arc.duration;
        if (p >= 1) {
          arc.active = false;
          arc.domHidden = true;
          el.style.opacity = '0';
          continue;
        }

        const travel = easeOutCubic(p) * 13;
        const cx = arc.startX + Math.cos(arc.angle) * travel * arc.dir;
        const cy = arc.startY + Math.sin(arc.angle) * travel - p * 2.6;
        const scale = 0.55 + p * 0.75;
        const alpha = Math.sin(clamp(p / 0.25, 0, 1) * (Math.PI / 2)) * (1 - p) * 0.75;

        el.setAttribute(
          'transform',
          `translate(${cx.toFixed(2)} ${cy.toFixed(2)}) scale(${(arc.dir * scale).toFixed(3)} ${scale.toFixed(3)})`
        );
        el.style.opacity = alpha.toFixed(3);
      }

      // Floating monochrome cuddle emotion waves (delicate mini-hearts & warmth arcs)
      for (let i = 0; i < cuddleEmotes.length; i++) {
        const emote = cuddleEmotes[i];
        const el = cuddleEmoteRefs.current[i];
        if (!el) continue;

        if (!emote.active) {
          if (!emote.domHidden) {
            emote.domHidden = true;
            el.style.opacity = '0';
          }
          continue;
        }

        emote.age += dt;
        const p = emote.age / emote.duration;
        if (p >= 1) {
          emote.active = false;
          emote.domHidden = true;
          el.style.opacity = '0';
          continue;
        }

        const rise = easeOutCubic(p) * emote.riseY;
        const ex =
          emote.startX +
          emote.driftX * p +
          Math.sin(p * Math.PI * 2.2 + emote.phase) * emote.swayAmp;
        const ey = emote.startY - rise;
        const scale = 0.58 + easeOutCubic(Math.min(1, p * 1.6)) * 0.55;
        const tilt = Math.sin(p * Math.PI * 2 + emote.phase) * 9;
        const alpha =
          Math.sin(clamp(p / 0.22, 0, 1) * (Math.PI / 2)) *
          Math.pow(1 - p, 1.15) *
          0.82;

        el.setAttribute(
          'transform',
          `translate(${ex.toFixed(2)} ${ey.toFixed(2)}) rotate(${tilt.toFixed(1)}) scale(${scale.toFixed(3)})`
        );
        el.style.opacity = alpha.toFixed(3);
      }

      // Scaled whisper-subtle preen feather flecks
      for (let i = 0; i < flecks.length; i++) {
        const fleck = flecks[i];
        const el = fleckRefs.current[i];
        if (!el) continue;

        if (!fleck.active) {
          if (!fleck.domHidden) {
            fleck.domHidden = true;
            el.style.opacity = '0';
          }
          continue;
        }

        fleck.age += dt;
        const p = fleck.age / fleck.duration;
        if (p >= 1) {
          fleck.active = false;
          fleck.domHidden = true;
          el.style.opacity = '0';
          continue;
        }

        const fx = fleck.startX + fleck.vx * p + Math.sin(p * 7) * 1.8;
        const fy = fleck.startY + fleck.vy * p + p * p * 8;
        const alpha = Math.sin(p * Math.PI) * 0.55;

        el.setAttribute('cx', fx.toFixed(2));
        el.setAttribute('cy', fy.toFixed(2));
        el.style.opacity = alpha.toFixed(3);
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    if (!document.hidden) {
      rafId = requestAnimationFrame(renderFrame);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (scrollSyncRafId) cancelAnimationFrame(scrollSyncRafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerCancel);
      document.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', scheduleScrollSync, true);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 pointer-events-none overflow-hidden ${
        behindContent ? 'z-[5]' : 'z-20'
      }`}
    >
      {/* Viewport-space compact visual chirp arcs & preen down-flecks */}
      <svg className="absolute inset-0 w-full h-full overflow-visible">
        {[0, 1, 2].map((idx) => (
          <path
            key={`chirp-arc-${idx}`}
            ref={(node) => {
              chirpArcRefs.current[idx] = node;
            }}
            d="M 0 -2.9 Q 3.0 0 0 2.9"
            fill="none"
            stroke={palette.chirpArc}
            strokeWidth="1.05"
            strokeLinecap="round"
            style={{ opacity: 0 }}
          />
        ))}
        {/* Floating cuddle emotion waves (alternating minimal hearts & warm purr-arcs) */}
        {[0, 1, 2, 3].map((idx) => (
          <path
            key={`cuddle-emote-${idx}`}
            ref={(node) => {
              cuddleEmoteRefs.current[idx] = node;
            }}
            d={
              idx % 2 === 0
                ? 'M 0 2.1 C -1.4 0.9 -2.8 -0.2 -2.8 -1.4 C -2.8 -2.3 -2.0 -2.9 -1.2 -2.9 C -0.6 -2.9 -0.15 -2.55 0 -2.05 C 0.15 -2.55 0.6 -2.9 1.2 -2.9 C 2.0 -2.9 2.8 -2.3 2.8 -1.4 C 2.8 -0.2 1.4 0.9 0 2.1 Z'
                : 'M -3.1 1.1 Q 0 -1.9 3.1 1.1'
            }
            fill="none"
            stroke={palette.chirpArc}
            strokeWidth="1.05"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ opacity: 0 }}
          />
        ))}
        {[0, 1].map((idx) => (
          <ellipse
            key={`preen-fleck-${idx}`}
            ref={(node) => {
              fleckRefs.current[idx] = node;
            }}
            cx="0"
            cy="0"
            rx="1.0"
            ry="0.55"
            fill={palette.whitePlumage}
            style={{ opacity: 0 }}
          />
        ))}
      </svg>

      {/* Compact Articulated Greyscale Pied Flycatcher Sprite */}
      <div
        ref={rootRef}
        className="absolute top-0 left-0 will-change-transform"
        style={{
          width: `${SVG_W}px`,
          height: `${SVG_H}px`,
          opacity: 0,
        }}
      >
        <svg
          width={SVG_W}
          height={SVG_H}
          viewBox="0 0 80 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible"
        >
          <defs>
            {/* Soft grounded 3D contact occlusion shadow */}
            <radialGradient id="pf-contact-shadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={palette.shadowCore} />
              <stop offset="58%" stopColor={palette.shadowMid} />
              <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
            </radialGradient>

            {/* 3D spherical breast & belly shading (overhead-front key light + underside bounce) */}
            <radialGradient
              id="pf-breast-3d"
              cx="58%"
              cy="34%"
              r="70%"
              fx="66%"
              fy="26%"
            >
              <stop offset="0%" stopColor={palette.whiteHi} />
              <stop offset="46%" stopColor={palette.whitePlumage} />
              <stop offset="78%" stopColor={palette.whiteMid} />
              <stop offset="93%" stopColor={palette.whiteShade} />
              <stop offset="100%" stopColor={palette.whiteBounce} />
            </radialGradient>

            {/* 3D sculpted cheek dome */}
            <radialGradient
              id="pf-cheek-3d"
              cx="60%"
              cy="35%"
              r="72%"
              fx="68%"
              fy="28%"
            >
              <stop offset="0%" stopColor={palette.whiteHi} />
              <stop offset="56%" stopColor={palette.whitePlumage} />
              <stop offset="100%" stopColor={palette.whiteShade} />
            </radialGradient>

            {/* 3D sculpted dark mantle & upper back */}
            <linearGradient
              id="pf-mantle-3d"
              x1="44"
              y1="29"
              x2="31"
              y2="46"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor={palette.darkHi} />
              <stop offset="42%" stopColor={palette.darkMid} />
              <stop offset="100%" stopColor={palette.darkDeep} />
            </linearGradient>

            {/* 3D sculpted crown dome */}
            <radialGradient
              id="pf-crown-3d"
              cx="56%"
              cy="28%"
              r="76%"
              fx="62%"
              fy="20%"
            >
              <stop offset="0%" stopColor={palette.darkHi} />
              <stop offset="48%" stopColor={palette.darkMid} />
              <stop offset="100%" stopColor={palette.darkDeep} />
            </radialGradient>

            {/* 3D folded resting wing volume */}
            <linearGradient
              id="pf-folded-wing-3d"
              x1="42"
              y1="34"
              x2="25"
              y2="49"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor={palette.darkHi} />
              <stop offset="38%" stopColor={palette.darkMid} />
              <stop offset="100%" stopColor={palette.darkDeep} />
            </linearGradient>

            {/* 3D near flapping wing (bright leading edge -> deep primary tips) */}
            <linearGradient
              id="pf-near-wing-3d"
              x1="36"
              y1="14"
              x2="16"
              y2="39"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor={palette.darkHi} />
              <stop offset="46%" stopColor={palette.darkMid} />
              <stop offset="100%" stopColor={palette.darkDeep} />
            </linearGradient>

            {/* 3D far flapping wing (recessed behind torso in depth shadow) */}
            <linearGradient
              id="pf-far-wing-3d"
              x1="35"
              y1="16"
              x2="14"
              y2="37"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor={palette.darkFarHi} />
              <stop offset="100%" stopColor={palette.darkFarDeep} />
            </linearGradient>

            {/* 3D tail feather volume (ambient occlusion near base) */}
            <linearGradient
              id="pf-tail-3d"
              x1="33"
              y1="44"
              x2="10"
              y2="56"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor={palette.darkDeep} />
              <stop offset="38%" stopColor={palette.darkMid} />
              <stop offset="100%" stopColor={palette.darkDeep} />
            </linearGradient>

            {/* 3D white wing patch volume */}
            <linearGradient
              id="pf-wing-patch-3d"
              x1="41"
              y1="37"
              x2="31"
              y2="44"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor={palette.whiteHi} />
              <stop offset="65%" stopColor={palette.whitePlumage} />
              <stop offset="100%" stopColor={palette.whiteShade} />
            </linearGradient>

            {/* 3D beveled upper & lower mandibles */}
            <linearGradient
              id="pf-beak-upper"
              x1="56"
              y1="26.2"
              x2="56"
              y2="28.8"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor={palette.beakTopHi} />
              <stop offset="55%" stopColor={palette.beakTopLo} />
              <stop offset="100%" stopColor={palette.beakBotLo} />
            </linearGradient>
            <linearGradient
              id="pf-beak-lower"
              x1="56"
              y1="28.1"
              x2="56"
              y2="29.8"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor={palette.beakBotHi} />
              <stop offset="100%" stopColor={palette.beakBotLo} />
            </linearGradient>

            {/* Glossy 3D glass-bead spherical eye */}
            <radialGradient
              id="pf-eye-3d"
              cx="50%"
              cy="50%"
              r="54%"
              fx="36%"
              fy="34%"
            >
              <stop offset="0%" stopColor={palette.eyeCenter} />
              <stop offset="68%" stopColor={palette.eyeCenter} />
              <stop offset="100%" stopColor={palette.eyeRim} />
            </radialGradient>
          </defs>

          <g ref={flipRef}>
            {/* Soft grounded 3D contact shadow right along the line, text, or icon */}
            <ellipse
              ref={shadowRef}
              cx="40"
              cy="62.4"
              rx="10.5"
              ry="2.1"
              fill="url(#pf-contact-shadow)"
              style={{ opacity: 0 }}
            />

            {/* Depth-separated tubular avian legs & gripping toes resting precisely at y=62 */}
            <g ref={legsRef}>
              {/* Far leg (recessed slightly darker in 3D space) */}
              <path
                d="M 38.4 49.5 L 36.2 56.2 L 38.2 61.6 M 38.2 61.6 L 42.4 62 M 38.2 61.6 L 35.1 62"
                stroke={palette.legsFar}
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Near leg (key-lit foreground with subtle specular shin highlight) */}
              <path
                d="M 42.8 49.8 L 40.6 56.4 L 42.5 61.8 M 42.5 61.8 L 46.8 62 M 42.5 61.8 L 39.2 62"
                stroke={palette.legsNear}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 42.9 50.4 L 41.0 56.1"
                stroke={palette.legsHighlight}
                strokeWidth="0.6"
                strokeLinecap="round"
              />
            </g>

            {/* Main articulated 3D torso, wings, tail, and head */}
            <g ref={bodyRootRef}>
              {/* Far wing (shaded behind body for clear 3D depth separation) */}
              <g ref={farWingRef} style={{ opacity: 0 }}>
                <path
                  d="M 39 36 C 31 20, 17 13, 8 17 C 13 24, 19 29, 27 34 C 31 36, 36 37, 39 36 Z"
                  fill="url(#pf-far-wing-3d)"
                  stroke={palette.darkEdge}
                  strokeWidth="0.65"
                  strokeLinejoin="round"
                />
                <path
                  d="M 21 23 C 25 26, 29 29, 33 32 L 29 33 C 25 30, 21 27, 18 24.5 Z"
                  fill={palette.whiteShade}
                  opacity="0.72"
                />
              </g>

              {/* Slender forked 3D tail with crisp sunlit outer edge */}
              <g ref={tailRef}>
                <path
                  d="M 31.5 43.2 L 9.5 52.8 L 12.2 55.1 L 15.2 53.6 L 12.8 56.8 L 33.2 46.8 Z"
                  fill="url(#pf-tail-3d)"
                  stroke={palette.darkEdge}
                  strokeWidth="0.65"
                  strokeLinejoin="round"
                />
                <path
                  d="M 32.2 46.2 L 13.6 55.7"
                  stroke="url(#pf-wing-patch-3d)"
                  strokeWidth="1.45"
                  strokeLinecap="round"
                />
                <path
                  d="M 30.8 43.9 L 11.4 52.5"
                  stroke={palette.darkRim}
                  strokeWidth="0.55"
                  strokeLinecap="round"
                />
              </g>

              {/* Volumetric 3D spherical throat, rounded breast, and pale belly */}
              <path
                d="M 48.2 31.5 C 53.2 35.8, 53.6 43.4, 48.8 48.6 C 43.8 53.8, 34.4 53.2, 29.8 47.4 C 28.4 45.6, 29.5 41.2, 33.4 37.8 C 38.2 33.6, 43.6 30.8, 48.2 31.5 Z"
                fill="url(#pf-breast-3d)"
                stroke={palette.whiteEdge}
                strokeWidth="0.7"
                strokeLinejoin="round"
              />
              {/* Soft specular chest highlight crest */}
              <ellipse
                cx="47.2"
                cy="38.2"
                rx="3.4"
                ry="5.1"
                transform="rotate(14 47.2 38.2)"
                fill={palette.whiteHi}
                opacity="0.45"
              />
              {/* Subtle underside belly shadow & leg-socket ambient occlusion */}
              <path
                d="M 48.2 47.9 C 43.5 52.5, 35.5 52.3, 31.2 47.4 C 36.0 50.0, 43.2 49.8, 48.2 47.9 Z"
                fill={palette.aoShadow}
                opacity="0.5"
              />
              {/* Subtle neck cast shadow from head onto upper breast */}
              <path
                d="M 43.8 32.2 C 46.2 34.1, 49.6 34.2, 51.3 32.8 C 49.5 35.4, 45.6 35.4, 43.2 33.4 Z"
                fill={palette.aoShadow}
                opacity="0.34"
              />

              {/* Sculpted 3D charcoal mantle & upper back */}
              <path
                d="M 45.8 30.2 C 40.2 30.4, 33.2 34.6, 28.8 42.6 C 28.4 43.4, 29.4 45.6, 31.5 45.2 C 37.4 43.8, 43.2 39.2, 47.4 33.2 Z"
                fill="url(#pf-mantle-3d)"
                stroke={palette.darkEdge}
                strokeWidth="0.65"
                strokeLinejoin="round"
              />
              {/* Dorsal specular rim highlight catching top key light */}
              <path
                d="M 44.6 30.9 C 39.8 31.5, 34.6 34.8, 30.8 40.4"
                stroke={palette.darkRim}
                strokeWidth="0.75"
                strokeLinecap="round"
              />

              {/* Folded resting 3D wing with soft cast shadow onto torso & sculpted white patch */}
              <g ref={foldedWingRef}>
                {/* Soft 3D drop occlusion cast beneath folded wing onto the breast */}
                <path
                  d="M 43.6 36.2 C 37.8 39.4, 31.6 44.4, 24.8 49.0 C 29.2 49.4, 35.2 47.8, 40.4 44.6 C 44.2 42.2, 46.0 39.2, 43.6 36.2 Z"
                  fill={palette.aoShadow}
                  opacity="0.45"
                />
                <path
                  d="M 43.2 34.6 C 36.4 35.6, 28.8 41.2, 23.6 48.2 C 26.8 48.8, 32.8 47.6, 38.8 44.4 C 43.6 41.8, 46.2 38.2, 43.2 34.6 Z"
                  fill="url(#pf-folded-wing-3d)"
                  stroke={palette.darkEdge}
                  strokeWidth="0.65"
                  strokeLinejoin="round"
                />
                {/* Sculpted upper wing shoulder highlight */}
                <path
                  d="M 42.2 35.4 C 37.2 36.6, 32.2 39.8, 28.2 43.8"
                  stroke={palette.darkRim}
                  strokeWidth="0.7"
                  strokeLinecap="round"
                />
                <path
                  d="M 40.6 37.2 C 37.2 38.6, 33.8 40.8, 31.4 43.2 C 33.8 43.8, 37.8 42.4, 41.2 39.8 C 42.1 39.1, 41.8 37.4, 40.6 37.2 Z"
                  fill="url(#pf-wing-patch-3d)"
                />
                <path
                  d="M 31.2 44.6 L 26.2 47.1"
                  stroke={palette.whiteMid}
                  strokeWidth="1.05"
                  strokeLinecap="round"
                />
              </g>

              {/* Articulated 3D near wing (flight, helicopter hover, landing & hop) */}
              <g ref={nearWingRef} style={{ opacity: 0 }}>
                <path
                  d="M 41.5 36.5 C 33.5 21, 20 11, 8.5 14.5 C 12.2 21.5, 16.5 27.5, 22.8 33.5 C 28.5 38.6, 36.2 40.2, 41.5 36.5 Z"
                  fill="url(#pf-near-wing-3d)"
                  stroke={palette.darkEdge}
                  strokeWidth="0.7"
                  strokeLinejoin="round"
                />
                {/* Sunlit leading-edge wing highlight */}
                <path
                  d="M 39.6 34.0 C 32.2 21.2, 20.6 12.6, 10.6 15.0"
                  stroke={palette.darkRim}
                  strokeWidth="0.85"
                  strokeLinecap="round"
                />
                <path
                  d="M 33.2 31.8 C 28.2 28.5, 23.4 24.4, 19.8 20.6 C 18.2 22.8, 19.6 26.4, 23.8 30.2 C 27.4 33.4, 31.2 34.2, 33.2 31.8 Z"
                  fill="url(#pf-wing-patch-3d)"
                />
                <path
                  d="M 15.8 18.2 L 10.6 16.8 M 17.6 22.2 L 12.4 20.9"
                  stroke={palette.wingTip}
                  strokeWidth="0.95"
                  strokeLinecap="round"
                />
              </g>

              {/* Articulated 3D Pied Flycatcher head (rotates independently of stationary body) */}
              <g ref={headRef}>
                {/* 3D spherical cranium core maintaining round volume during mid-turn front-view */}
                <g ref={headSphereRef} style={{ opacity: 0 }}>
                  <ellipse
                    cx="48.0"
                    cy="28.3"
                    rx="5.7"
                    ry="4.9"
                    fill="url(#pf-cheek-3d)"
                    stroke={palette.whiteEdge}
                    strokeWidth="0.6"
                  />
                  <path
                    d="M 42.0 28.6 C 41.6 24.4, 44.0 21.3, 48.0 21.3 C 52.0 21.3, 54.4 24.4, 54.0 28.6 C 52.2 29.4, 50.2 29.2, 48.0 29.0 C 45.8 29.2, 43.8 29.4, 42.0 28.6 Z"
                    fill="url(#pf-crown-3d)"
                    stroke={palette.darkEdge}
                    strokeWidth="0.65"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 44.6 23.2 C 46.2 21.7, 49.8 21.7, 51.4 23.2"
                    stroke={palette.darkRim}
                    strokeWidth="0.8"
                    strokeLinecap="round"
                  />
                </g>

                {/* Sculpted profile cheek & crown dome */}
                <g ref={headProfileSkullRef}>
                  {/* Rounded 3D white cheek */}
                  <path
                    d="M 44.5 28.5 C 45.2 32.8, 49.4 34.4, 52.8 31.8 C 54.4 30.5, 55.2 28.6, 54.6 27.2 L 46.8 26.8 Z"
                    fill="url(#pf-cheek-3d)"
                    stroke={palette.whiteEdge}
                    strokeWidth="0.6"
                  />
                  {/* Sculpted 3D charcoal crown dome */}
                  <path
                    d="M 42.6 31.6 C 41.2 27.2, 43.2 22.2, 48.2 21.4 C 52.4 20.8, 55.4 23.8, 55.4 27.4 C 53.2 28.8, 49.6 29.4, 46.8 30.2 C 45.2 30.8, 43.8 31.4, 42.6 31.6 Z"
                    fill="url(#pf-crown-3d)"
                    stroke={palette.darkEdge}
                    strokeWidth="0.65"
                    strokeLinejoin="round"
                  />
                  {/* Top-front crown rim light */}
                  <path
                    d="M 44.4 24.4 C 46.2 22.0, 50.2 21.4, 53.0 22.9"
                    stroke={palette.darkRim}
                    strokeWidth="0.8"
                    strokeLinecap="round"
                  />
                </g>

                {/* Rotating 3D face features (forehead blaze, beveled beak & glossy spherical eye) */}
                <g ref={headFaceRef}>
                  {/* Convex 3D white forehead blaze */}
                  <ellipse
                    cx="53.6"
                    cy="25.2"
                    rx="1.75"
                    ry="1.25"
                    transform="rotate(-18 53.6 25.2)"
                    fill="url(#pf-cheek-3d)"
                  />

                  {/* 3D beveled upper & lower mandibles */}
                  <path
                    ref={upperBeakRef}
                    d="M 54.6 26.5 L 62.0 27.9 L 54.5 28.6 Z"
                    fill="url(#pf-beak-upper)"
                    stroke={palette.darkEdge}
                    strokeWidth="0.5"
                    strokeLinejoin="round"
                  />
                  <path
                    ref={lowerBeakRef}
                    d="M 54.4 28.2 L 60.6 28.8 L 54.1 29.6 Z"
                    fill="url(#pf-beak-lower)"
                    stroke={palette.darkEdge}
                    strokeWidth="0.5"
                    strokeLinejoin="round"
                  />

                  {/* Glossy 3D spherical glass-bead eye */}
                  <g ref={eyeOpenRef}>
                    <circle
                      cx="50.5"
                      cy="26.1"
                      r="2.05"
                      fill={palette.aoShadow}
                      opacity="0.55"
                    />
                    <circle cx="50.5" cy="26.1" r="1.78" fill="url(#pf-eye-3d)" />
                    <circle
                      ref={eyeCatchlightRef}
                      cx="51.1"
                      cy="25.5"
                      r="0.62"
                      fill={palette.eyeCatchlight}
                    />
                    <circle
                      cx="49.75"
                      cy="26.85"
                      r="0.32"
                      fill={palette.eyeBounce}
                    />
                  </g>
                  <line
                    ref={eyeBlinkRef}
                    x1="49.0"
                    y1="26.1"
                    x2="52.0"
                    y2="26.1"
                    stroke={palette.whiteMid}
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    style={{ opacity: 0 }}
                  />
                  {/* Warm happy closed-smile eye when being cuddled on hover */}
                  <path
                    ref={eyeHappyRef}
                    d="M 48.7 26.5 Q 50.5 24.2 52.3 26.5"
                    fill="none"
                    stroke={palette.whiteHi}
                    strokeWidth="1.35"
                    strokeLinecap="round"
                    style={{ opacity: 0 }}
                  />
                </g>
              </g>
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
});
