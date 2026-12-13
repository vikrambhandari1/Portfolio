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

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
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

function pickRandomPerch(
  excludeId: string | null,
  preferNonWork = false
): ActivePerch | null {
  const segments = measurePerchSegments();
  if (segments.length === 0) return null;

  let pool = segments.filter((s) => s.id !== excludeId);
  if (pool.length === 0) pool = segments;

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
  const upperBeakRef = useRef<SVGPathElement | null>(null);
  const lowerBeakRef = useRef<SVGPathElement | null>(null);
  const eyeOpenRef = useRef<SVGGElement | null>(null);
  const eyeBlinkRef = useRef<SVGLineElement | null>(null);

  const chirpArcRefs = useRef<Array<SVGPathElement | null>>([null, null, null]);
  const fleckRefs = useRef<Array<SVGEllipseElement | null>>([null, null]);

  const isDark = theme === 'dark';

  // Greyscale Pied Flycatcher palette — tuned for crisp pied markings at compact 32px scale
  const palette = isDark
    ? {
        darkPlumage: '#2D2D33',
        darkPlumageDeep: '#1E1E22',
        darkOutline: '#7A7A85',
        wingTip: '#232328',
        whitePlumage: '#F0F0EE',
        whiteShade: '#C8C8CC',
        whiteOutline: '#A1A1AA',
        beak: '#D4D4D8',
        legs: '#A1A1AA',
        eye: '#09090B',
        eyeCatchlight: '#FAFAFA',
        chirpArc: '#D4D4D8',
        shadow: 'rgba(0, 0, 0, 0.52)',
      }
    : {
        darkPlumage: '#202024',
        darkPlumageDeep: '#121215',
        darkOutline: '#18181B',
        wingTip: '#1A1A1E',
        whitePlumage: '#F8F8F6',
        whiteShade: '#D8D8D4',
        whiteOutline: '#3F3F46',
        beak: '#27272A',
        legs: '#3F3F46',
        eye: '#09090B',
        eyeCatchlight: '#FFFFFF',
        chirpArc: '#3F3F46',
        shadow: 'rgba(0, 0, 0, 0.17)',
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
      wingPhase: 0,
      wingSpread: 0,
      bodyPitch: 0,
      bodyBounceY: 0,
      headPitch: 0,
      headOffsetX: 0,
      headOffsetY: 0,
      beakOpen: 0,
      tailAngle: 0,
      tailFan: 1,
      legTuck: 0,
      wingRuffle: 0,
      shadowOpacity: 0,
      visibleOpacity: 0,

      // Approach / tap reaction cooldown
      lastSpookAt: 0,
      approachedAlert: 0,
    };

    const chirpArcs: ChirpArcState[] = [
      { active: false, domHidden: true, age: 0, duration: 0.68, startX: 0, startY: 0, dir: 1, angle: -0.35 },
      { active: false, domHidden: true, age: 0, duration: 0.68, startX: 0, startY: 0, dir: 1, angle: -0.15 },
      { active: false, domHidden: true, age: 0, duration: 0.68, startX: 0, startY: 0, dir: 1, angle: -0.45 },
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

    const startFlightTo = (target: ActivePerch, fromOffscreen = false) => {
      state.perch = target;
      state.hoverHeight = randRange(21, 28);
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

      // Hover spot slightly above & offset horizontally so it looks down into the landing spot
      const approachDir: 1 | -1 = target.x >= state.x ? 1 : -1;
      state.dir = approachDir;
      state.destX = target.x - approachDir * randRange(3, 7);
      state.destY = target.y - state.hoverHeight;

      const dist = Math.hypot(state.destX - state.startX, state.destY - state.startY);
      const midX = (state.startX + state.destX) * 0.5;
      const archLift = clamp(dist * 0.24, 28, 95);
      const topY = Math.min(state.startY, state.destY) - archLift;

      state.ctrl1X = lerp(state.startX, midX, 0.72);
      state.ctrl1Y = clamp(topY + randRange(-10, 10), 28, window.innerHeight - 40);
      state.ctrl2X = lerp(midX, state.destX, 0.65);
      state.ctrl2Y = clamp(
        state.destY - randRange(18, 40),
        30,
        window.innerHeight - 40
      );

      state.mode = 'fly_to';
      state.modeTime = 0;
      state.modeDuration = clamp(dist / 310, 0.72, 1.6);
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

    const startTakeoffToRandom = () => {
      state.mode = 'takeoff';
      state.modeTime = 0;
      state.modeDuration = 0.2;
      state.subAction = 'idle';
    };

    const triggerApproachReaction = (pointerX: number, isTouchTap: boolean) => {
      if (prefersReducedMotion) return;
      if (state.mode !== 'perched') return;

      const now = performance.now();
      if (now - state.lastSpookAt < 480) return;
      state.lastSpookAt = now;

      const perch = state.perch;
      // Sideways hop strictly along wide real elements (footer line or longer text)
      const canHop =
        perch &&
        perch.allowHop &&
        state.hopsSinceFlight < (isTouchTap ? 1 : 2) &&
        perch.maxX - perch.minX >= 52;

      if (canHop && perch) {
        const awayDir: 1 | -1 = state.x >= pointerX ? 1 : -1;
        const desiredDist = randRange(34, 58);
        let candidateX = state.x + awayDir * desiredDist;

        if (candidateX < perch.minX || candidateX > perch.maxX) {
          candidateX = clamp(candidateX, perch.minX, perch.maxX);
        }

        if (Math.abs(candidateX - state.x) >= 26) {
          state.dir = candidateX >= state.x ? 1 : -1;
          state.hopStartX = state.x;
          state.hopEndX = candidateX;
          state.hopBaseY = state.y;
          state.hopHeight = randRange(10, 14);
          state.mode = 'hop';
          state.modeTime = 0;
          state.modeDuration = 0.3;
          state.hopsSinceFlight += 1;
          state.subAction = 'idle';
          perch.x = candidateX;
          return;
        }
      }

      // Otherwise take off gracefully to another visible line, heading, icon, or work title
      startTakeoffToRandom();
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      if (state.mode !== 'perched') return;

      const birdCenterY = state.y - 11;
      const dist = Math.hypot(e.clientX - state.x, e.clientY - birdCenterY);
      if (dist < 46) {
        triggerApproachReaction(e.clientX, false);
      } else if (dist < 86) {
        state.approachedAlert = Math.min(1, state.approachedAlert + 0.35);
        state.dir = e.clientX >= state.x ? 1 : -1;
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (state.mode !== 'perched') return;
      const birdCenterY = state.y - 11;
      const dist = Math.hypot(e.clientX - state.x, e.clientY - birdCenterY);
      const hitDist = e.pointerType === 'touch' ? 56 : 44;
      if (dist < hitDist) {
        triggerApproachReaction(e.clientX, e.pointerType === 'touch');
      }
    };

    let scrollSyncRafId = 0;
    let prevDir: 1 | -1 | 0 = 0;
    let prevBlinking: boolean | null = null;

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
      state.approachedAlert = Math.max(0, state.approachedAlert - dt * 1.4);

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
      let targetBeakOpen = 0;
      let targetTailAngle = 0;
      let targetTailFan = 1;
      let targetLegTuck = 0;
      let targetWingRuffle = 0;
      let targetShadow = 0;
      let wingFreq = 0;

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
        state.visibleOpacity = Math.min(1, state.visibleOpacity + dt * 4.5);
        const u = clamp(state.modeTime / state.modeDuration, 0, 1);
        const t = easeInOutCubic(u);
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

        const undulate = Math.sin(u * Math.PI * 3) * 3.4 * Math.sin(u * Math.PI);
        const prevX = state.x;
        const prevY = state.y;
        state.x = bx;
        state.y = by + undulate;

        const vx = state.x - prevX;
        const vy = state.y - prevY;
        if (Math.abs(vx) > 0.12) {
          state.dir = vx >= 0 ? 1 : -1;
        }

        const glideWindow = u > 0.34 && u < 0.48;
        wingFreq = glideWindow ? 1.5 : 8.8;
        targetWingSpread = glideWindow ? 0.55 : 1.0;
        const slopePitch = clamp((vy / (Math.abs(vx) + 1.2)) * 24, -18, 20);
        targetBodyPitch = slopePitch + 8;
        targetHeadPitch = u > 0.72 ? lerp(0, 18, (u - 0.72) / 0.28) : -4;
        targetTailAngle = -6 + slopePitch * 0.2;
        targetTailFan = 1.06;
        targetLegTuck = 1;
        targetShadow = 0;

        if (u >= 1) {
          // Helicopter hover & downward stare before landing on the text/line/icon
          state.mode = 'hover_inspect';
          state.modeTime = 0;
          state.modeDuration = randRange(1.2, 1.8);
          if (state.perch) {
            state.dir = state.perch.x >= state.x ? 1 : -1;
          }
        }
      } else if (state.mode === 'hover_inspect') {
        state.visibleOpacity = 1;
        const u = clamp(state.modeTime / state.modeDuration, 0, 1);
        const perch = state.perch;

        if (perch) {
          const hoverBobY = Math.sin(state.modeTime * 5.6 + state.hoverSeed) * 1.8;
          const hoverDriftX = Math.cos(state.modeTime * 3.2 + state.hoverSeed) * 1.3;
          const targetHoverX = perch.x - state.dir * 2.2 + hoverDriftX;
          const targetHoverY = perch.y - state.hoverHeight + hoverBobY;

          state.x = lerp(state.x, targetHoverX, 1 - Math.exp(-7 * dt));
          state.y = lerp(state.y, targetHoverY, 1 - Math.exp(-7 * dt));
        }

        // Rapid helicopter wingbeats + downward inspection stare
        wingFreq = 15.2;
        targetWingSpread = 1.0;
        targetBodyPitch = -11 + Math.sin(state.modeTime * 5.6) * 2.2;
        const stareTilt = Math.sin(u * Math.PI * 2) * 4.5;
        targetHeadPitch = 28 + stareTilt;
        targetHeadOffsetX = 1.2;
        targetHeadOffsetY = 1.4;
        targetTailAngle = 19 + Math.sin(state.modeTime * 11) * 2.5;
        targetTailFan = 1.24;
        targetLegTuck = u > 0.72 ? lerp(0.85, 0.25, (u - 0.72) / 0.28) : 0.85;
        targetShadow = 0.2 * u;

        if (u >= 1) {
          state.mode = 'land';
          state.modeTime = 0;
          state.modeDuration = 0.34;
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

        wingFreq = u < 0.65 ? 12.2 : 3.0;
        targetWingSpread = u < 0.55 ? 0.92 : lerp(0.92, 0, (u - 0.55) / 0.45);
        targetBodyPitch = lerp(-12, 3, eased);
        targetBodyBounceY = u > 0.7 ? Math.sin(((u - 0.7) / 0.3) * Math.PI) * 2.4 : 0;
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

        if (state.subAction === 'idle') {
          state.idleHeadTimer -= dt;
          if (state.idleHeadTimer <= 0) {
            state.idleHeadTarget = randRange(-9, 10);
            state.idleHeadTimer = randRange(0.85, 1.9);
            if (Math.random() < 0.26) {
              state.dir = state.dir === 1 ? -1 : 1;
            }
          }
          targetHeadPitch = state.idleHeadTarget - state.approachedAlert * 8;
          targetBodyPitch = -state.approachedAlert * 4;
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
          if (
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
        const crouch = u < 0.45 ? Math.sin((u / 0.45) * Math.PI) : 0;
        const lift = u >= 0.45 ? easeOutCubic((u - 0.45) / 0.55) : 0;

        targetBodyBounceY = crouch * 3.2;
        targetBodyPitch = crouch * 14 - lift * 14;
        targetWingSpread = lift * 0.95;
        wingFreq = 11;
        targetLegTuck = lift * 0.6;
        targetShadow = 1 - lift;
        if (state.perch) {
          state.y = state.perch.y - lift * 8;
        }

        if (u >= 1) {
          const nextPerch = pickRandomPerch(state.perch?.id ?? null, false);
          if (nextPerch) {
            startFlightTo(nextPerch, false);
          } else {
            state.mode = 'waiting';
            state.modeTime = 0;
            state.modeDuration = 0.6;
          }
        }
      }

      const fastSmooth = 1 - Math.exp(-18 * dt);
      const medSmooth = 1 - Math.exp(-12 * dt);

      state.wingPhase += dt * wingFreq * Math.PI * 2;
      state.wingSpread = lerp(state.wingSpread, targetWingSpread, fastSmooth);
      state.bodyPitch = lerp(state.bodyPitch, targetBodyPitch, medSmooth);
      state.bodyBounceY = lerp(state.bodyBounceY, targetBodyBounceY, fastSmooth);
      state.headPitch = lerp(state.headPitch, targetHeadPitch, fastSmooth);
      state.headOffsetX = lerp(state.headOffsetX, targetHeadOffsetX, fastSmooth);
      state.headOffsetY = lerp(state.headOffsetY, targetHeadOffsetY, fastSmooth);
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

      if (flipRef.current && state.dir !== prevDir) {
        prevDir = state.dir;
        flipRef.current.setAttribute(
          'transform',
          state.dir === 1 ? '' : 'translate(80 0) scale(-1 1)'
        );
      }

      if (shadowRef.current) {
        shadowRef.current.style.opacity = state.shadowOpacity.toFixed(3);
        const shadowScale = 0.72 + state.shadowOpacity * 0.28;
        shadowRef.current.setAttribute('rx', (9.5 * shadowScale).toFixed(2));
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
        headRef.current.setAttribute(
          'transform',
          `translate(${state.headOffsetX.toFixed(2)} ${state.headOffsetY.toFixed(2)}) rotate(${state.headPitch.toFixed(2)} 47 30)`
        );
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

      const isBlinking = state.blinkProgress < 0.72;
      if (isBlinking !== prevBlinking && eyeOpenRef.current && eyeBlinkRef.current) {
        prevBlinking = isBlinking;
        eyeOpenRef.current.style.opacity = isBlinking ? '0' : '1';
        eyeBlinkRef.current.style.opacity = isBlinking ? '1' : '0';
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
          <g ref={flipRef}>
            {/* Subtle contact shadow right along the line, text, or icon */}
            <ellipse
              ref={shadowRef}
              cx="40"
              cy="62.4"
              rx="9.5"
              ry="1.8"
              fill={palette.shadow}
              style={{ opacity: 0 }}
            />

            {/* Slender avian legs & gripping toes resting precisely at y=62 */}
            <g ref={legsRef}>
              <path
                d="M 38.4 49.5 L 36.2 56.2 L 38.2 61.6 M 38.2 61.6 L 42.4 62 M 38.2 61.6 L 35.1 62"
                stroke={palette.legs}
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 42.8 49.8 L 40.6 56.4 L 42.5 61.8 M 42.5 61.8 L 46.8 62 M 42.5 61.8 L 39.2 62"
                stroke={palette.legs}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* Main articulated torso, wings, tail, and head */}
            <g ref={bodyRootRef}>
              {/* Far wing */}
              <g ref={farWingRef} style={{ opacity: 0 }}>
                <path
                  d="M 39 36 C 31 20, 17 13, 8 17 C 13 24, 19 29, 27 34 C 31 36, 36 37, 39 36 Z"
                  fill={palette.darkPlumageDeep}
                  stroke={palette.darkOutline}
                  strokeWidth="1.0"
                  strokeLinejoin="round"
                />
                <path
                  d="M 21 23 C 25 26, 29 29, 33 32 L 29 33 C 25 30, 21 27, 18 24.5 Z"
                  fill={palette.whiteShade}
                  opacity="0.86"
                />
              </g>

              {/* Slender forked Pied Flycatcher tail with crisp white outer edge */}
              <g ref={tailRef}>
                <path
                  d="M 31.5 43.2 L 9.5 52.8 L 12.2 55.1 L 15.2 53.6 L 12.8 56.8 L 33.2 46.8 Z"
                  fill={palette.darkPlumageDeep}
                  stroke={palette.darkOutline}
                  strokeWidth="1.0"
                  strokeLinejoin="round"
                />
                <path
                  d="M 32.2 46.2 L 13.6 55.7"
                  stroke={palette.whitePlumage}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </g>

              {/* Crisp white throat, rounded breast, and pale belly */}
              <path
                d="M 48.2 31.5 C 53.2 35.8, 53.6 43.4, 48.8 48.6 C 43.8 53.8, 34.4 53.2, 29.8 47.4 C 28.4 45.6, 29.5 41.2, 33.4 37.8 C 38.2 33.6, 43.6 30.8, 48.2 31.5 Z"
                fill={palette.whitePlumage}
                stroke={palette.whiteOutline}
                strokeWidth="1.15"
                strokeLinejoin="round"
              />
              <path
                d="M 48.6 47.6 C 43.8 52.4, 35.5 52.2, 31.2 47.2 C 36.2 49.4, 43.2 49.2, 48.6 47.6 Z"
                fill={palette.whiteShade}
                opacity="0.8"
              />

              {/* Dark charcoal Pied Flycatcher mantle & upper back */}
              <path
                d="M 45.8 30.2 C 40.2 30.4, 33.2 34.6, 28.8 42.6 C 28.4 43.4, 29.4 45.6, 31.5 45.2 C 37.4 43.8, 43.2 39.2, 47.4 33.2 Z"
                fill={palette.darkPlumage}
                stroke={palette.darkOutline}
                strokeWidth="1.05"
                strokeLinejoin="round"
              />

              {/* Folded resting wing with crisp white Pied Flycatcher wing patch */}
              <g ref={foldedWingRef}>
                <path
                  d="M 43.2 34.6 C 36.4 35.6, 28.8 41.2, 23.6 48.2 C 26.8 48.8, 32.8 47.6, 38.8 44.4 C 43.6 41.8, 46.2 38.2, 43.2 34.6 Z"
                  fill={palette.darkPlumageDeep}
                  stroke={palette.darkOutline}
                  strokeWidth="1.05"
                  strokeLinejoin="round"
                />
                <path
                  d="M 40.6 37.2 C 37.2 38.6, 33.8 40.8, 31.4 43.2 C 33.8 43.8, 37.8 42.4, 41.2 39.8 C 42.1 39.1, 41.8 37.4, 40.6 37.2 Z"
                  fill={palette.whitePlumage}
                />
                <path
                  d="M 31.2 44.6 L 26.2 47.1"
                  stroke={palette.whiteShade}
                  strokeWidth="1.15"
                  strokeLinecap="round"
                />
              </g>

              {/* Articulated near wing (flight, helicopter hover, landing & hop) */}
              <g ref={nearWingRef} style={{ opacity: 0 }}>
                <path
                  d="M 41.5 36.5 C 33.5 21, 20 11, 8.5 14.5 C 12.2 21.5, 16.5 27.5, 22.8 33.5 C 28.5 38.6, 36.2 40.2, 41.5 36.5 Z"
                  fill={palette.darkPlumage}
                  stroke={palette.darkOutline}
                  strokeWidth="1.1"
                  strokeLinejoin="round"
                />
                <path
                  d="M 33.2 31.8 C 28.2 28.5, 23.4 24.4, 19.8 20.6 C 18.2 22.8, 19.6 26.4, 23.8 30.2 C 27.4 33.4, 31.2 34.2, 33.2 31.8 Z"
                  fill={palette.whitePlumage}
                />
                <path
                  d="M 15.8 18.2 L 10.6 16.8 M 17.6 22.2 L 12.4 20.9"
                  stroke={palette.wingTip}
                  strokeWidth="0.95"
                  strokeLinecap="round"
                />
              </g>

              {/* Articulated Pied Flycatcher head */}
              <g ref={headRef}>
                <path
                  d="M 44.5 28.5 C 45.2 32.8, 49.4 34.4, 52.8 31.8 C 54.4 30.5, 55.2 28.6, 54.6 27.2 L 46.8 26.8 Z"
                  fill={palette.whitePlumage}
                  stroke={palette.whiteOutline}
                  strokeWidth="0.95"
                />
                <path
                  d="M 42.6 31.6 C 41.2 27.2, 43.2 22.2, 48.2 21.4 C 52.4 20.8, 55.4 23.8, 55.4 27.4 C 53.2 28.8, 49.6 29.4, 46.8 30.2 C 45.2 30.8, 43.8 31.4, 42.6 31.6 Z"
                  fill={palette.darkPlumage}
                  stroke={palette.darkOutline}
                  strokeWidth="1.05"
                  strokeLinejoin="round"
                />
                {/* Crisp white forehead blaze */}
                <ellipse
                  cx="53.6"
                  cy="25.2"
                  rx="1.75"
                  ry="1.25"
                  transform="rotate(-18 53.6 25.2)"
                  fill={palette.whitePlumage}
                />

                {/* Split upper/lower mandibles */}
                <path
                  ref={upperBeakRef}
                  d="M 54.6 26.5 L 62.0 27.9 L 54.5 28.6 Z"
                  fill={palette.beak}
                  stroke={palette.darkOutline}
                  strokeWidth="0.75"
                  strokeLinejoin="round"
                />
                <path
                  ref={lowerBeakRef}
                  d="M 54.4 28.2 L 60.6 28.8 L 54.1 29.6 Z"
                  fill={palette.beak}
                  stroke={palette.darkOutline}
                  strokeWidth="0.7"
                  strokeLinejoin="round"
                />

                {/* Expressive eye */}
                <g ref={eyeOpenRef}>
                  <circle cx="50.5" cy="26.1" r="1.75" fill={palette.eye} />
                  <circle cx="51.1" cy="25.5" r="0.6" fill={palette.eyeCatchlight} />
                </g>
                <line
                  ref={eyeBlinkRef}
                  x1="49.0"
                  y1="26.1"
                  x2="52.0"
                  y2="26.1"
                  stroke={palette.whiteShade}
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  style={{ opacity: 0 }}
                />
              </g>
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
});
