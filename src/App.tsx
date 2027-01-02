/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
  lazy,
  Suspense,
} from 'react';
import { flushSync } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import type Lenis from 'lenis';
import {
  CornerDownLeft,
  Sun,
  Moon,
  Copy,
  Check,
  FileText,
  ArrowUpRight,
  Download,
  Star,
} from 'lucide-react';
import {
  DESIGNER_INFO,
  PROJECTS,
  Project,
  CaseStudySection,
} from './data/portfolioData.ts';
import {
  SECURITY_PLACE_TOPICS,
  KEPT_HEALTH_TOPICS,
  MAYBE_AT_HOME_TOPICS,
  PLANTIFY_TOPICS,
  TOUR_ME_APP_TOPICS,
  EUCLID_VISIONARY_OPTICS_TOPICS,
} from './data/caseStudyTopics.ts';
import { ConstellationCanvas } from './components/ConstellationCanvas.tsx';
import { PiedFlycatcher } from './components/PiedFlycatcher.tsx';
import { WindyGrassland } from './components/windy-grassland/WindyGrassland.tsx';

// Retry once on transient dynamic-import fetch blips (e.g., dev server dep refresh or brief network drop)
function retryImport<T>(loader: () => Promise<T>): Promise<T> {
  return loader().catch(
    () =>
      new Promise<T>((resolve, reject) => {
        window.setTimeout(() => {
          loader().then(resolve, reject);
        }, 250);
      })
  );
}

// On-demand code-split loaders (preloaded on hover/focus/press for instant navigation)
const loadBottomScrollIsland = () =>
  retryImport(() => import('./components/BottomScrollIsland.tsx'));
const loadSecurityPlace = () =>
  retryImport(() => import('./components/SecurityPlaceCaseStudy.tsx'));
const loadKeptHealth = () =>
  retryImport(() => import('./components/KeptHealthCaseStudy.tsx'));
const loadPlantify = () =>
  retryImport(() => import('./components/PlantifyCaseStudy.tsx'));
const loadTourMeApp = () =>
  retryImport(() => import('./components/TourMeAppCaseStudy.tsx'));
const loadMaybeAtHome = () =>
  retryImport(() => import('./components/MaybeAtHomeCaseStudy.tsx'));
const loadEuclidVisionaryOptics = () =>
  retryImport(() => import('./components/EuclidVisionaryOpticsCaseStudy.tsx'));
const loadLenis = () => retryImport(() => import('lenis'));

const BottomScrollIsland = lazy(() =>
  loadBottomScrollIsland().then((m) => ({ default: m.BottomScrollIsland }))
);
const SecurityPlaceCaseStudy = lazy(() =>
  loadSecurityPlace().then((m) => ({ default: m.SecurityPlaceCaseStudy }))
);
const KeptHealthCaseStudy = lazy(() =>
  loadKeptHealth().then((m) => ({ default: m.KeptHealthCaseStudy }))
);
const PlantifyCaseStudy = lazy(() =>
  loadPlantify().then((m) => ({ default: m.PlantifyCaseStudy }))
);
const TourMeAppCaseStudy = lazy(() =>
  loadTourMeApp().then((m) => ({ default: m.TourMeAppCaseStudy }))
);
const MaybeAtHomeCaseStudy = lazy(() =>
  loadMaybeAtHome().then((m) => ({ default: m.MaybeAtHomeCaseStudy }))
);
const EuclidVisionaryOpticsCaseStudy = lazy(() =>
  loadEuclidVisionaryOptics().then((m) => ({
    default: m.EuclidVisionaryOpticsCaseStudy,
  }))
);

const PROJECT_CHUNK_LOADERS: Record<string, () => Promise<unknown>> = {
  'security-place': loadSecurityPlace,
  'kept-health': loadKeptHealth,
  maybeathome: loadMaybeAtHome,
  plantify: loadPlantify,
  'tour-me-app': loadTourMeApp,
  'euclid-visionary-optics': loadEuclidVisionaryOptics,
};

const preloadedIds = new Set<string>();
function preloadProjectAssets(projectId: string) {
  if (!preloadedIds.has(projectId)) {
    const loader = PROJECT_CHUNK_LOADERS[projectId];
    if (loader) {
      preloadedIds.add(projectId);
      loader().catch(() => {
        preloadedIds.delete(projectId);
      });
    }
  }
  if (!preloadedIds.has('__shared_case_study__')) {
    preloadedIds.add('__shared_case_study__');
    loadLenis().catch(() => {
      preloadedIds.delete('__shared_case_study__');
    });
    if (typeof window !== 'undefined' && window.innerWidth < 1280) {
      loadBottomScrollIsland().catch(() => {
        // Non-critical preload; lazy boundary will fetch on demand.
      });
    }
  }
}

/**
 * Custom SVG right-pointing navigation arrow (→)
 * that stays straight at rest and smoothly nudges right on hover.
 */
const MorphingRedirectIcon: React.FC<{ isHovered: boolean }> = React.memo(({
  isHovered,
}) => {
  return (
    <motion.svg
      width="16"
      height="16"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{
        rotate: 0,
        x: isHovered ? 2 : 0,
        scale: isHovered ? 1.08 : 1,
      }}
      transition={{
        type: 'spring',
        stiffness: 380,
        damping: 20,
        mass: 0.7,
      }}
      className="overflow-visible"
    >
      {/* Horizontal stem */}
      <motion.line
        x1="3.5"
        y1="9"
        x2="13.5"
        y2="9"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        animate={{
          opacity: 1,
          x1: isHovered ? 2.5 : 3.5,
        }}
        transition={{
          type: 'spring',
          stiffness: 380,
          damping: 20,
        }}
      />

      {/* Top wing of the arrow */}
      <motion.line
        x1="8.5"
        y1="4"
        x2="13.75"
        y2="9"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        animate={{
          x1: 8.5,
          y1: isHovered ? 3.75 : 4,
          x2: 13.75,
          y2: 9,
        }}
        transition={{
          type: 'spring',
          stiffness: 380,
          damping: 20,
        }}
      />

      {/* Bottom wing of the arrow */}
      <motion.line
        x1="8.5"
        y1="14"
        x2="13.75"
        y2="9"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        animate={{
          x1: 8.5,
          y1: isHovered ? 14.25 : 14,
          x2: 13.75,
          y2: 9,
        }}
        transition={{
          type: 'spring',
          stiffness: 380,
          damping: 20,
        }}
      />
    </motion.svg>
  );
});

function getProjectFromHash(): Project | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (hash.startsWith('work/')) {
    const slug = hash.replace('work/', '');
    return PROJECTS.find((p) => p.id === slug) || null;
  }
  return null;
}

function getSectionsForProject(project: Project): CaseStudySection[] {
  if (project.id === 'security-place') {
    return SECURITY_PLACE_TOPICS.map((t) => ({
      id: t.id,
      title: t.title,
      content: '',
    }));
  }
  if (project.id === 'kept-health') {
    return KEPT_HEALTH_TOPICS.map((t) => ({
      id: t.id,
      title: t.title,
      content: '',
    }));
  }
  if (project.id === 'maybeathome') {
    return MAYBE_AT_HOME_TOPICS.map((t) => ({
      id: t.id,
      title: t.title,
      content: '',
    }));
  }
  if (project.id === 'plantify') {
    return PLANTIFY_TOPICS.map((t) => ({
      id: t.id,
      title: t.title,
      content: '',
    }));
  }
  if (project.id === 'tour-me-app') {
    return TOUR_ME_APP_TOPICS.map((t) => ({
      id: t.id,
      title: t.title,
      content: '',
    }));
  }
  if (project.id === 'euclid-visionary-optics') {
    return EUCLID_VISIONARY_OPTICS_TOPICS.map((t) => ({
      id: t.id,
      title: t.title,
      content: '',
    }));
  }
  if (project.sections && project.sections.length > 0) {
    return project.sections;
  }
  return [
    {
      id: 'overview',
      title: 'Overview',
      content: `Case study overview and background data for ${project.title} will be added here.`,
    },
    {
      id: 'problem',
      title: 'The problem',
      content: `Problem framing, user pain points, and business objectives for ${project.title} will be added here.`,
    },
    {
      id: 'research',
      title: 'Research & insights',
      content: `User research findings, behavioral insights, and discovery notes for ${project.title} will be added here.`,
    },
    {
      id: 'design-solution',
      title: 'Design & architecture',
      content: `Wireframes, interaction flows, design system components, and visual design details for ${project.title} will be added here.`,
    },
    {
      id: 'outcome',
      title: 'Impact & outcome',
      content: `Key outcomes, metrics, and final reflections for ${project.title} will be added here.`,
    },
  ];
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [hoveredFooterId, setHoveredFooterId] = useState<string | null>(null);
  const [hoveredSocialId, setHoveredSocialId] = useState<string | null>(null);
  const [hoveredSidebarId, setHoveredSidebarId] = useState<string | null>(null);
  const [isThemeHovered, setIsThemeHovered] = useState(false);
  const [isIndexHovered, setIsIndexHovered] = useState(false);
  const [isConnectOpen, setIsConnectOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copiedEmailTimerRef = useRef<number | null>(null);
  const [activeSectionId, setActiveSectionId] = useState<string>('overview');
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(hover: none), (pointer: coarse)').matches ||
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0
    );
  });

  useEffect(() => {
    const mq = window.matchMedia('(hover: none), (pointer: coarse)');
    const syncTouchState = () => {
      const detected =
        mq.matches ||
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0;
      setIsTouchDevice((prev) => prev || detected);
    };
    const markTouch = () => {
      setIsTouchDevice(true);
    };

    syncTouchState();
    mq.addEventListener('change', syncTouchState);
    window.addEventListener('touchstart', markTouch, {
      capture: true,
      passive: true,
    });
    return () => {
      mq.removeEventListener('change', syncTouchState);
      window.removeEventListener('touchstart', markTouch, true);
    };
  }, []);

  // Transient tap-pulse timers so touch devices play the exact hover pill & icon micro-animations
  // on button tap and smoothly release back to rest without stuck hover states.
  const touchPulseTimersRef = useRef<{
    theme: number | null;
    project: number | null;
    footer: number | null;
    social: number | null;
  }>({ theme: null, project: null, footer: null, social: null });

  const pulseThemeTouch = useCallback(() => {
    if (touchPulseTimersRef.current.theme !== null) {
      window.clearTimeout(touchPulseTimersRef.current.theme);
    }
    setIsThemeHovered(true);
    touchPulseTimersRef.current.theme = window.setTimeout(() => {
      setIsThemeHovered(false);
      touchPulseTimersRef.current.theme = null;
    }, 340);
  }, []);

  const pulseProjectTouch = useCallback((projectId: string) => {
    if (touchPulseTimersRef.current.project !== null) {
      window.clearTimeout(touchPulseTimersRef.current.project);
      touchPulseTimersRef.current.project = null;
    }
    setHoveredId(projectId);
  }, []);

  const releaseProjectTouch = useCallback(() => {
    if (touchPulseTimersRef.current.project !== null) {
      window.clearTimeout(touchPulseTimersRef.current.project);
    }
    touchPulseTimersRef.current.project = window.setTimeout(() => {
      setHoveredId(null);
      touchPulseTimersRef.current.project = null;
    }, 260);
  }, []);

  const pulseFooterTouch = useCallback((id: string, persistWhileOpen = false) => {
    if (touchPulseTimersRef.current.footer !== null) {
      window.clearTimeout(touchPulseTimersRef.current.footer);
      touchPulseTimersRef.current.footer = null;
    }
    setHoveredFooterId(id);
    if (!persistWhileOpen) {
      touchPulseTimersRef.current.footer = window.setTimeout(() => {
        setHoveredFooterId((prev) => (prev === id ? null : prev));
        touchPulseTimersRef.current.footer = null;
      }, 360);
    }
  }, []);

  const pulseSocialTouch = useCallback((id: string) => {
    if (touchPulseTimersRef.current.social !== null) {
      window.clearTimeout(touchPulseTimersRef.current.social);
    }
    setHoveredSocialId(id);
    touchPulseTimersRef.current.social = window.setTimeout(() => {
      setHoveredSocialId((prev) => (prev === id ? null : prev));
      touchPulseTimersRef.current.social = null;
    }, 320);
  }, []);

  useEffect(() => {
    return () => {
      const timers = touchPulseTimersRef.current;
      if (timers.theme !== null) window.clearTimeout(timers.theme);
      if (timers.project !== null) window.clearTimeout(timers.project);
      if (timers.footer !== null) window.clearTimeout(timers.footer);
      if (timers.social !== null) window.clearTimeout(timers.social);
    };
  }, []);

  const handleThemeToggle = useCallback(() => {
    const nextTheme: 'dark' | 'light' = theme === 'dark' ? 'light' : 'dark';
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const docWithTransition = document as Document & {
      startViewTransition?: (callback: () => void) => { finished: Promise<void> };
    };

    if (!prefersReducedMotion && typeof docWithTransition.startViewTransition === 'function') {
      docWithTransition.startViewTransition(() => {
        flushSync(() => {
          setTheme(nextTheme);
        });
      });
    } else {
      setTheme(nextTheme);
    }
  }, [theme]);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const scrollContentRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const connectMenuRef = useRef<HTMLDivElement | null>(null);
  const connectPanelRef = useRef<HTMLDivElement | null>(null);
  const isProgrammaticScrollRef = useRef(false);
  const programmaticScrollTimerRef = useRef<number | null>(null);
  const scrollRafRef = useRef<number>(0);

  const projectSections = useMemo(
    () => (activeProject ? getSectionsForProject(activeProject) : []),
    [activeProject]
  );

  useEffect(() => {
    // Always start on the homepage by default and clear any stale hash from previous preview sessions
    if (window.location.hash) {
      window.history.replaceState(
        null,
        document.title,
        window.location.pathname + window.location.search
      );
    }
  }, []);

  useEffect(() => {
    const handleOutsidePointer = (e: PointerEvent) => {
      const target = e.target as Node;
      const inTrigger = connectMenuRef.current?.contains(target) ?? false;
      const inPanel = connectPanelRef.current?.contains(target) ?? false;
      if (!inTrigger && !inPanel) {
        setIsConnectOpen(false);
        setHoveredSocialId(null);
        setHoveredFooterId((prev) => (prev === 'elsewhere' ? null : prev));
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsConnectOpen(false);
        setHoveredSocialId(null);
        setHoveredFooterId((prev) => (prev === 'elsewhere' ? null : prev));
      }
    };
    document.addEventListener('pointerdown', handleOutsidePointer);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handleOutsidePointer);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const proj = getProjectFromHash();
      setActiveProject(proj);
      setIsConnectOpen(false);
      if (proj) {
        const secs = getSectionsForProject(proj);
        if (secs.length > 0) {
          setActiveSectionId(secs[0].id);
        }
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  // Update active left-index topic on scroll (rAF-throttled to avoid redundant layout reads)
  const handleCaseStudyScroll = useCallback(() => {
    if (!activeProject || isProgrammaticScrollRef.current) return;
    if (scrollRafRef.current) return;

    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = 0;
      const container = scrollContainerRef.current;
      if (!container || isProgrammaticScrollRef.current) return;

      const triggerOffset = 140;
      let currentId = projectSections[0]?.id || '';

      for (let i = 0; i < projectSections.length; i++) {
        const sec = projectSections[i];
        const el = document.getElementById(`topic-${sec.id}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerOffset) {
            currentId = sec.id;
          } else {
            break;
          }
        }
      }

      // If scrolled near the very bottom of container, highlight the last topic
      if (
        container.scrollHeight - container.scrollTop - container.clientHeight <
        40
      ) {
        currentId =
          projectSections[projectSections.length - 1]?.id || currentId;
      }

      setActiveSectionId((prev) =>
        currentId && currentId !== prev ? currentId : prev
      );
    });
  }, [activeProject, projectSections]);

  // Initialize Lenis smooth scroll on work page dynamically (zero Lenis bytes loaded on homepage)
  useEffect(() => {
    if (!activeProject) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      return;
    }

    const secs = getSectionsForProject(activeProject);
    if (secs.length > 0) {
      setActiveSectionId(secs[0].id);
    }

    const wrapperEl = scrollContainerRef.current;
    if (!wrapperEl) return;
    wrapperEl.scrollTo({ top: 0 });

    let cancelled = false;
    let rafId = 0;
    const initTimer = window.setTimeout(() => {
      loadLenis().then(({ default: LenisCtor }) => {
        if (cancelled) return;
        const contentEl = scrollContentRef.current;
        if (!wrapperEl || !contentEl) return;

        const lenis = new LenisCtor({
          wrapper: wrapperEl,
          content: contentEl,
          lerp: 0.1,
          wheelMultiplier: 0.7,
          gestureOrientation: 'vertical',
          smoothWheel: true,
          autoResize: true,
        });

        lenisRef.current = lenis;
        lenis.on('scroll', handleCaseStudyScroll);

        const raf = (time: number) => {
          if (cancelled) return;
          if (!document.hidden) {
            lenis.raf(time);
          }
          rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
      }).catch(() => {
        // Fall back gracefully to native container scrolling if smooth scroll fails to load.
      });
    }, 40);

    return () => {
      cancelled = true;
      window.clearTimeout(initTimer);
      if (rafId) cancelAnimationFrame(rafId);
      if (scrollRafRef.current) {
        cancelAnimationFrame(scrollRafRef.current);
        scrollRafRef.current = 0;
      }
      if (programmaticScrollTimerRef.current !== null) {
        window.clearTimeout(programmaticScrollTimerRef.current);
        programmaticScrollTimerRef.current = null;
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };
  }, [activeProject, handleCaseStudyScroll]);

  const scrollToTopic = useCallback((sectionId: string) => {
    setActiveSectionId(sectionId);
    const el = document.getElementById(`topic-${sectionId}`);
    if (el) {
      isProgrammaticScrollRef.current = true;
      if (programmaticScrollTimerRef.current !== null) {
        window.clearTimeout(programmaticScrollTimerRef.current);
      }
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, {
          offset: -64,
          duration: 1.15,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      } else {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      programmaticScrollTimerRef.current = window.setTimeout(() => {
        isProgrammaticScrollRef.current = false;
        programmaticScrollTimerRef.current = null;
      }, 1150);
    }
  }, []);

  const scrollToTop = useCallback(() => {
    if (projectSections.length > 0) {
      setActiveSectionId(projectSections[0].id);
    }
    isProgrammaticScrollRef.current = true;
    if (programmaticScrollTimerRef.current !== null) {
      window.clearTimeout(programmaticScrollTimerRef.current);
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, {
        duration: 1.15,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
    programmaticScrollTimerRef.current = window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
      programmaticScrollTimerRef.current = null;
    }, 1150);
  }, [projectSections]);

  const openProjectPage = useCallback((project: Project) => {
    preloadProjectAssets(project.id);
    setHoveredId(null);
    setIsThemeHovered(false);
    setActiveProject(project);
    window.location.hash = `/work/${project.id}`;
  }, []);

  const closeProjectPage = useCallback(() => {
    setIsIndexHovered(false);
    setHoveredSidebarId(null);
    setActiveProject(null);
    if (window.location.hash) {
      window.history.pushState(
        '',
        document.title,
        window.location.pathname + window.location.search
      );
    }
  }, []);

  const isDark = theme === 'dark';

  // Prevent double/triple-click and outside-content text selection on mouse/trackpad
  // while keeping desktop click-press-drag and touch press-and-hold selection fully intact.
  useEffect(() => {
    let lastTouchTime = 0;
    let lastPointerType = 'mouse';
    let multiClickBlocked = false;
    let dragStartedInsideContent = false;
    let resetBlockTimer: number | null = null;

    const isTouchInteraction = () =>
      lastPointerType === 'touch' || Date.now() - lastTouchTime < 800;

    const getTargetElement = (target: EventTarget | null): Element | null => {
      if (target instanceof Element) return target;
      if (target instanceof Node) return target.parentElement;
      return null;
    };

    const isEditableTarget = (target: EventTarget | null): boolean => {
      const el = getTargetElement(target);
      if (!el) return false;
      const tag = el.tagName;
      return (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        (el as HTMLElement).isContentEditable ||
        Boolean(el.closest('input, textarea, [contenteditable="true"]'))
      );
    };

    const isInsideSelectableContent = (target: EventTarget | null): boolean => {
      const el = getTargetElement(target);
      if (!el) return false;
      return Boolean(el.closest('[data-selectable-content="true"]'));
    };

    const handleTouchStart = () => {
      lastTouchTime = Date.now();
      lastPointerType = 'touch';
    };

    const handlePointerDown = (e: PointerEvent) => {
      lastPointerType = e.pointerType || 'mouse';
      if (e.pointerType === 'touch') {
        lastTouchTime = Date.now();
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (isTouchInteraction() || isEditableTarget(e.target)) return;
      if (e.button !== 0) return;

      if (resetBlockTimer !== null) {
        window.clearTimeout(resetBlockTimer);
        resetBlockTimer = null;
      }

      const insideContent = isInsideSelectableContent(e.target);

      // Block double-click, triple-click, or rapid multi-click word/line selection
      if (e.detail >= 2) {
        multiClickBlocked = true;
        dragStartedInsideContent = false;
        e.preventDefault();
        window.getSelection()?.removeAllRanges();
        return;
      }

      multiClickBlocked = false;
      dragStartedInsideContent = insideContent;

      // Clicking outside the readable content area clears any existing selection and cannot start a new one
      if (!insideContent) {
        window.getSelection()?.removeAllRanges();
      }
    };

    const handleSelectStart = (e: Event) => {
      if (isTouchInteraction() || isEditableTarget(e.target)) return;

      if (
        multiClickBlocked ||
        !dragStartedInsideContent ||
        !isInsideSelectableContent(e.target)
      ) {
        e.preventDefault();
      }
    };

    const handleDoubleClick = (e: MouseEvent) => {
      if (isTouchInteraction() || isEditableTarget(e.target)) return;
      e.preventDefault();
      window.getSelection()?.removeAllRanges();
    };

    const handleMouseUp = () => {
      if (multiClickBlocked) {
        resetBlockTimer = window.setTimeout(() => {
          multiClickBlocked = false;
          resetBlockTimer = null;
        }, 0);
      }
    };

    document.addEventListener('touchstart', handleTouchStart, {
      capture: true,
      passive: true,
    });
    document.addEventListener('pointerdown', handlePointerDown, {
      capture: true,
      passive: true,
    });
    document.addEventListener('mousedown', handleMouseDown, true);
    document.addEventListener('selectstart', handleSelectStart, true);
    document.addEventListener('dblclick', handleDoubleClick, true);
    document.addEventListener('mouseup', handleMouseUp, true);

    return () => {
      if (resetBlockTimer !== null) {
        window.clearTimeout(resetBlockTimer);
      }
      document.removeEventListener('touchstart', handleTouchStart, true);
      document.removeEventListener('pointerdown', handlePointerDown, true);
      document.removeEventListener('mousedown', handleMouseDown, true);
      document.removeEventListener('selectstart', handleSelectStart, true);
      document.removeEventListener('dblclick', handleDoubleClick, true);
      document.removeEventListener('mouseup', handleMouseUp, true);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (copiedEmailTimerRef.current !== null) {
        window.clearTimeout(copiedEmailTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(() => {
    const selection = window.getSelection();
    if (selection && !selection.isCollapsed) {
      return;
    }
    try {
      navigator.clipboard?.writeText(DESIGNER_INFO.email)?.catch(() => {});
    } catch {
      // Ignore clipboard error
    }
    setCopiedEmail(true);
    if (copiedEmailTimerRef.current !== null) {
      window.clearTimeout(copiedEmailTimerRef.current);
    }
    copiedEmailTimerRef.current = window.setTimeout(() => {
      setCopiedEmail(false);
      copiedEmailTimerRef.current = null;
    }, 1800);
  }, []);

  const bgClass = isDark
    ? 'bg-[#0F0F10] text-[#EDEDED] selection:bg-[#EDEDED] selection:text-[#0F0F10]'
    : 'bg-[#F6F6F6] text-[#171717] selection:bg-[#171717] selection:text-[#F6F6F6]';

  const mutedText = isDark ? 'text-[#888888]' : 'text-[#666666]';
  const subtleText = isDark ? 'text-[#525252]' : 'text-[#999999]';
  const highlightText = isDark ? 'text-[#EDEDED]' : 'text-[#171717]';
  const hoverHighlightText = isDark
    ? 'hover:text-[#EDEDED]'
    : 'hover:text-[#171717]';

  // High-contrast left content bar tokens (applies to every work context & tab)
  const sidebarMetaText = isDark
    ? 'text-[#63636B] hover:text-[#FFFFFF]'
    : 'text-[#8E8E96] hover:text-[#09090B]';
  const sidebarActiveTab = isDark
    ? 'text-[#FFFFFF] font-semibold'
    : 'text-[#09090B] font-semibold';
  const sidebarInactiveTab = isDark
    ? 'text-[#52525B] hover:text-[#A1A1AA] font-normal'
    : 'text-[#9CA3AF] hover:text-[#3F3F46] font-normal';

  const pillBg = isDark ? 'bg-white/[0.06]' : 'bg-black/[0.05]';
  const tooltipPillSurface = isDark
    ? 'bg-[#202024]/95 text-[#F4F4F5] border border-white/[0.09] shadow-[0_6px_20px_rgba(0,0,0,0.45)]'
    : 'bg-[#18181B]/92 text-[#FAFAFA] border border-black/[0.08] shadow-[0_6px_18px_rgba(0,0,0,0.14)]';
  const borderClass = isDark ? 'border-white/[0.08]' : 'border-black/[0.08]';
  const dividerLineClass = isDark ? 'bg-white/[0.08]' : 'bg-black/[0.08]';
  const blockCardClass = isDark
    ? 'bg-white/[0.03] border border-white/[0.06]'
    : 'bg-black/[0.025] border border-black/[0.05]';

  const elsewhereLinks = useMemo<
    Array<{
      id: string;
      label: string;
      handle?: string;
      href: string;
      download?: string;
      isResume?: boolean;
      icon: React.ReactNode;
    }>
  >(
    () => [
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'in/vikrambhandari1',
        href: DESIGNER_INFO.social.linkedin,
        icon: (
          <svg
            className="w-4 h-4 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect width="20" height="20" x="2" y="2" rx="4.5" ry="4.5" />
            <path d="M7.5 7.5v.01" />
            <path d="M7.5 11v5.5" />
            <path d="M11.5 16.5V11" />
            <path d="M11.5 13.5a2.5 2.5 0 0 1 5 0v3" />
          </svg>
        ),
      },
      {
        id: 'x',
        label: 'X',
        handle: '@vikram_atd',
        href: DESIGNER_INFO.social.x,
        icon: (
          <svg
            className="w-4 h-4 shrink-0"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        ),
      },
      {
        id: 'medium',
        label: 'Medium',
        handle: '@vikrambhandari1',
        href: DESIGNER_INFO.social.medium,
        icon: (
          <svg
            className="w-4 h-4 shrink-0"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
          </svg>
        ),
      },
      {
        id: 'resume',
        label: 'Resume',
        href: DESIGNER_INFO.resumePdfUrl,
        download: 'Vikram_Bhandari_2027.pdf',
        isResume: true,
        icon: <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />,
      },
    ],
    []
  );

  return (
    <div
      ref={scrollContainerRef}
      onScroll={handleCaseStudyScroll}
      className={`relative w-full no-scrollbar select-none font-sans text-[15px] leading-[1.6] transition-colors duration-300 ease-out ${bgClass} ${
        activeProject
          ? 'h-screen overflow-y-auto'
          : 'min-h-dvh overflow-y-auto md:h-screen md:overflow-hidden flex flex-col'
      }`}
    >
      {/* Minimal Winter Frosted Paper Backdrop & Compact Pied Flycatcher (Homepage only) */}
      {!activeProject && <ConstellationCanvas theme={theme} />}
      {!activeProject && (
        <PiedFlycatcher theme={theme} behindContent={isConnectOpen} />
      )}

      <AnimatePresence mode="wait">
        {activeProject ? (
          /* ===============================================================
             DEDICATED CASE STUDY PAGE (LEFT INDEX SIDEBAR + LENIS SMOOTH SCROLL BODY)
          =============================================================== */
          <motion.div
            ref={scrollContentRef}
            key={`project-${activeProject.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full min-h-screen"
          >
            {/* Top-right subtle theme toggle */}
            <div
              className="fixed top-7 right-6 md:right-10 z-30 flex flex-col items-center"
              onMouseEnter={() => {
                if (!isTouchDevice) setIsThemeHovered(true);
              }}
              onMouseLeave={() => {
                if (!isTouchDevice) setIsThemeHovered(false);
              }}
            >
              <motion.button
                whileTap={{ scale: 0.9, rotate: 12 }}
                whileHover={{ scale: 1.08, rotate: 12 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                type="button"
                onPointerDown={(e) => {
                  if (e.pointerType === 'touch') pulseThemeTouch();
                }}
                onClick={handleThemeToggle}
                onFocus={() => {
                  if (!isTouchDevice) setIsThemeHovered(true);
                }}
                onBlur={() => {
                  if (!isTouchDevice) setIsThemeHovered(false);
                }}
                aria-label="Toggle theme"
                className={`relative w-[40px] h-[40px] sm:w-[34px] sm:h-[34px] rounded-full inline-flex items-center justify-center transition-colors cursor-pointer ${
                  isThemeHovered ? highlightText : `${mutedText} ${hoverHighlightText}`
                }`}
              >
                <AnimatePresence>
                  {isThemeHovered && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{ duration: 0.16 }}
                      className={`absolute inset-0 rounded-full ${pillBg} -z-10`}
                    />
                  )}
                </AnimatePresence>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={isDark ? 'sun' : 'moon'}
                    initial={{ opacity: 0, rotate: -40, scale: 0.72 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 40, scale: 0.72 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-flex items-center justify-center"
                  >
                    {isDark ? (
                      <Sun className="w-4 h-4" />
                    ) : (
                      <Moon className="w-4 h-4" />
                    )}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            </div>

            {/* LEFT FIXED INDEX SIDEBAR (Desktop xl+ only; replaced by BottomScrollIsland on mobile & iPad/tablet) */}
            <aside className="hidden xl:block xl:fixed xl:top-[72px] xl:left-14 xl:w-48 z-20">
              <div className="max-w-none">
                {/* ↩ Index button with floating pill tooltip */}
                <div
                  className="relative inline-flex items-center"
                  onMouseEnter={() => setIsIndexHovered(true)}
                  onMouseLeave={() => setIsIndexHovered(false)}
                >
                  <motion.button
                    whileHover={{ x: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                    type="button"
                    onClick={closeProjectPage}
                    onFocus={() => setIsIndexHovered(true)}
                    onBlur={() => setIsIndexHovered(false)}
                    className={`relative px-2 py-1 -ml-2 rounded-md inline-flex items-center gap-1.5 text-[13px] ${sidebarMetaText} transition-colors duration-150 cursor-pointer group`}
                  >
                    <AnimatePresence>
                      {isIndexHovered && (
                        <motion.span
                          initial={{ opacity: 0, scale: 0.92 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.92 }}
                          transition={{ duration: 0.15 }}
                          className={`absolute inset-0 rounded-md ${pillBg} -z-10`}
                        />
                      )}
                    </AnimatePresence>
                    <CornerDownLeft className="w-3.5 h-3.5 opacity-80 transition-transform group-hover:-translate-x-0.5" />
                    <span>Index</span>
                  </motion.button>

                  <AnimatePresence>
                    {!isTouchDevice && isIndexHovered && (
                      <motion.div
                        initial={{
                          opacity: 0,
                          x: -6,
                          scale: 0.9,
                          filter: 'blur(4px)',
                        }}
                        animate={{
                          opacity: 1,
                          x: 8,
                          scale: 1,
                          filter: 'blur(0px)',
                        }}
                        exit={{
                          opacity: 0,
                          x: -4,
                          scale: 0.92,
                          filter: 'blur(4px)',
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 460,
                          damping: 26,
                          mass: 0.6,
                        }}
                        className={` left-full px-2.5 py-0.5 rounded-full text-[11px] font-medium whitespace-nowrap pointer-events-none backdrop-blur-md ${tooltipPillSurface}`}
                      >
                        Home
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Clickable Case Study Topic Headings */}
                <nav
                  aria-label="Case study sections"
                  className="mt-7 flex flex-col items-start"
                >
                  <div
                    className="flex flex-col items-start space-y-1 w-full -ml-2"
                    onMouseLeave={() => setHoveredSidebarId(null)}
                  >
                    {projectSections.map((section) => {
                      const isSectionActive = activeSectionId === section.id;
                      const isSectionHovered = hoveredSidebarId === section.id;
                      return (
                        <motion.button
                          key={section.id}
                          type="button"
                          whileTap={{ scale: 0.98 }}
                          onMouseEnter={() => setHoveredSidebarId(section.id)}
                          onFocus={() => setHoveredSidebarId(section.id)}
                          onBlur={() => setHoveredSidebarId(null)}
                          onClick={() => scrollToTopic(section.id)}
                          aria-current={isSectionActive ? 'true' : undefined}
                          className={`relative px-2 py-1 rounded-md text-[13px] text-left leading-[1.45] transition-colors duration-150 cursor-pointer ${
                            isSectionActive
                              ? sidebarActiveTab
                              : sidebarInactiveTab
                          }`}
                        >
                          {isSectionHovered && (
                            <motion.span
                              layoutId="sidebar-section-hover-pill"
                              className={`absolute inset-0 rounded-md ${pillBg} -z-10`}
                              transition={{
                                type: 'spring',
                                stiffness: 440,
                                damping: 30,
                              }}
                            />
                          )}
                          <motion.span
                            animate={{
                              x: isSectionHovered ? 2 : 0,
                            }}
                            transition={{
                              type: 'spring',
                              stiffness: 420,
                              damping: 26,
                            }}
                            className="inline-block"
                          >
                            {section.title}
                          </motion.span>
                        </motion.button>
                      );
                    })}
                  </div>
                </nav>
              </div>
            </aside>

            {/* CENTER CASE STUDY BODY COLUMN (Exact 550px content width with Lenis inertial smooth scroll) */}
            <div className="w-full px-6 pt-16 xl:pt-[72px] pb-4 xl:pb-2 overflow-x-clip">
              <div
                data-selectable-content="true"
                className="w-full max-w-[550px] mx-auto space-y-16 select-text"
              >
              <Suspense
                fallback={
                  <div className="space-y-6 animate-pulse" aria-busy="true">
                    <div
                      className={`h-5 w-44 rounded-md ${
                        isDark ? 'bg-white/[0.06]' : 'bg-black/[0.06]'
                      }`}
                    />
                    <div
                      className={`h-24 w-full rounded-xl ${
                        isDark ? 'bg-white/[0.04]' : 'bg-black/[0.04]'
                      }`}
                    />
                  </div>
                }
              >
                {activeProject.id === 'security-place' ? (
                  <SecurityPlaceCaseStudy theme={theme} />
                ) : activeProject.id === 'kept-health' ? (
                  <KeptHealthCaseStudy theme={theme} />
                ) : activeProject.id === 'maybeathome' ? (
                  <MaybeAtHomeCaseStudy theme={theme} />
                ) : activeProject.id === 'plantify' ? (
                  <PlantifyCaseStudy theme={theme} />
                ) : activeProject.id === 'tour-me-app' ? (
                  <TourMeAppCaseStudy theme={theme} />
                ) : activeProject.id === 'euclid-visionary-optics' ? (
                  <EuclidVisionaryOpticsCaseStudy theme={theme} />
                ) : (
                projectSections.map((section) => (
                  <motion.section
                    key={section.id}
                    id={`topic-${section.id}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.25 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="scroll-mt-16 space-y-5"
                  >
                    {/* Topic Heading + Animated Horizontal Rule (matching jordangilroy.com/projects/studio-x) */}
                    <div className="flex items-center gap-4 overflow-hidden">
                      <motion.h2
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.5 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}
                      >
                        {section.title}
                      </motion.h2>
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: false, amount: 0.5 }}
                        transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
                        className={`h-px flex-1 origin-left ${dividerLineClass}`}
                      />
                    </div>

                    {/* Topic Body Content (Ready for user's case study data) */}
                    <div className="space-y-4">
                      <p className={`text-[14.5px] ${mutedText} leading-[1.65]`}>
                        {section.content}
                      </p>

                      <div
                        className={`rounded-xl p-6 min-h-[180px] flex items-center justify-center text-[13px] ${subtleText} ${blockCardClass}`}
                      >
                        <span>
                          {activeProject.title} — {section.title} content block
                        </span>
                      </div>
                    </div>
                  </motion.section>
                ))
              )}
              </Suspense>

              {/* Unified Case Study 3-Star Footer Divider */}
              <div
                aria-hidden="true"
                className={`mt-5! pt-0 flex items-center gap-4 opacity-40 ${highlightText}`}
              >
                <div className={`h-px flex-1 ${dividerLineClass}`} />
                <div className="flex items-center gap-2.5">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                </div>
                <div className={`h-px flex-1 ${dividerLineClass}`} />
              </div>
              </div>
            </div>

            {/* Full-bleed Windy Grassland Animated Footer Background */}
            <div
              aria-hidden="true"
              className="windy-grassland-footer relative pointer-events-none select-none z-[1] w-full -mt-6 h-[clamp(380px,42vw,560px)]"
            >
              <WindyGrassland theme={theme} />
            </div>
          </motion.div>
        ) : (
          /* ===============================================================
             MAIN SINGLE-SCREEN BENJI.ORG VIEW (ZERO SCROLL ON DESKTOP)
          =============================================================== */
          <motion.div
            key="home-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex-1 flex flex-col min-h-dvh md:h-screen w-full"
          >
            <main className="relative z-10 w-full flex-1 flex flex-col justify-center px-6 py-12 md:py-8">
              <div
                data-selectable-content="true"
                className="w-full max-w-[550px] mx-auto space-y-8 select-text"
              >
              {/* 1. Name & Role Header */}
              <header className="flex items-center justify-between">
                <div>
                  <h1
                    data-bird-perch="name-heading"
                    data-bird-perch-kind="text"
                    className="text-[15px] font-medium tracking-[-0.01em]"
                  >
                    {DESIGNER_INFO.name}
                  </h1>
                  <p className={`text-[14px] ${mutedText}`}>
                    Updated December 2026
                  </p>
                </div>

                <div
                  className="relative flex flex-col items-center"
                  onMouseEnter={() => {
                    if (!isTouchDevice) setIsThemeHovered(true);
                  }}
                  onMouseLeave={() => {
                    if (!isTouchDevice) setIsThemeHovered(false);
                  }}
                >
                  <motion.button
                    whileTap={{ scale: 0.9, rotate: 12 }}
                    whileHover={{ scale: 1.08, rotate: 12 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                    type="button"
                    onPointerDown={(e) => {
                      if (e.pointerType === 'touch') pulseThemeTouch();
                    }}
                    onClick={handleThemeToggle}
                    onFocus={() => {
                      if (!isTouchDevice) setIsThemeHovered(true);
                    }}
                    onBlur={() => {
                      if (!isTouchDevice) setIsThemeHovered(false);
                    }}
                    aria-label="Toggle theme"
                    className={`relative w-[40px] h-[40px] sm:w-[34px] sm:h-[34px] rounded-full inline-flex items-center justify-center transition-colors cursor-pointer ${
                      isThemeHovered ? highlightText : `${mutedText} ${hoverHighlightText}`
                    }`}
                  >
                    <AnimatePresence>
                      {isThemeHovered && (
                        <motion.span
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.85 }}
                          transition={{ duration: 0.16 }}
                          className={`absolute inset-0 rounded-full ${pillBg} -z-10`}
                        />
                      )}
                    </AnimatePresence>
                    <span
                      data-bird-perch="theme-icon"
                      data-bird-perch-kind="icon"
                      className="inline-flex items-center justify-center w-4 h-4"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={isDark ? 'sun' : 'moon'}
                          initial={{ opacity: 0, rotate: -40, scale: 0.72 }}
                          animate={{ opacity: 1, rotate: 0, scale: 1 }}
                          exit={{ opacity: 0, rotate: 40, scale: 0.72 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="inline-flex items-center justify-center"
                        >
                          {isDark ? (
                            <Sun className="w-4 h-4" />
                          ) : (
                            <Moon className="w-4 h-4" />
                          )}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                  </motion.button>
                </div>
              </header>

              {/* 2. Basic Details About Me (Benji Taylor Format) */}
              <section className={`space-y-3.5 text-[14.5px] ${mutedText}`}>
                <p>
                  I'm a self-taught{' '}
                  <span className={highlightText}>UI/UX designer</span> with{' '}
                  <span className={highlightText}>6+ years of experience</span>{' '}
                  turning messy problems into clear, simple products. I love
                  this work because one thoughtful design decision can make
                  everyday life easier for so many people. Off the clock, I'm
                  playing football,{' '}
                  <span className={highlightText}>vibe coding</span>, or
                  exploring the latest tech and devices.
                </p>
              </section>

              {/* 3. Work Listing (Straight Right Arrow → with Hover Slide + Hover Pill Tooltip) */}
              <section className="space-y-2">
                <h2
                  data-bird-perch="work-heading"
                  data-bird-perch-kind="text"
                  className={`text-[13px] ${subtleText}`}
                >
                  Work
                </h2>

                <div
                  className="flex flex-col -mx-2.5"
                  onMouseLeave={() => setHoveredId(null)}
                >
                  {PROJECTS.map((project, idx) => {
                    const isHovered = hoveredId === project.id;
                    const isDimmed = hoveredId !== null && !isHovered;
                    return (
                      <motion.button
                        key={project.id}
                        type="button"
                        whileTap={{ scale: 0.985 }}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{
                          opacity: isDimmed ? 0.35 : 1,
                          y: 0,
                        }}
                        transition={{
                          opacity: { duration: 0.18, ease: 'easeOut' },
                          y: { delay: 0.05 + idx * 0.04, duration: 0.25 },
                        }}
                        onPointerDown={(e) => {
                          preloadProjectAssets(project.id);
                          if (e.pointerType === 'touch') {
                            pulseProjectTouch(project.id);
                          }
                        }}
                        onPointerUp={(e) => {
                          if (e.pointerType === 'touch') releaseProjectTouch();
                        }}
                        onPointerCancel={() => setHoveredId(null)}
                        onMouseEnter={() => {
                          preloadProjectAssets(project.id);
                          if (!isTouchDevice) setHoveredId(project.id);
                        }}
                        onFocus={() => {
                          preloadProjectAssets(project.id);
                          if (!isTouchDevice) setHoveredId(project.id);
                        }}
                        onBlur={() => {
                          if (!isTouchDevice) setHoveredId(null);
                        }}
                        onClick={() => openProjectPage(project)}
                        className="relative px-2.5 py-2 rounded-lg flex items-center justify-between gap-4 text-left cursor-pointer group"
                      >
                        {isHovered && (
                          <motion.span
                            layoutId="project-hover-pill"
                            className={`absolute inset-0 rounded-lg ${pillBg} -z-10`}
                            transition={{
                              type: 'spring',
                              stiffness: 440,
                              damping: 30,
                              mass: 0.7,
                            }}
                          />
                        )}

                        <motion.span
                          data-bird-perch={`work-title-${project.id}`}
                          data-bird-perch-kind="text"
                          animate={{ x: isHovered ? 2.5 : 0 }}
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 26,
                          }}
                          className={`font-medium text-[14.5px] transition-colors duration-200 truncate ${
                            isDimmed ? mutedText : highlightText
                          }`}
                        >
                          {project.title}
                        </motion.span>

                        <span
                          className={`shrink-0 ${
                            isHovered ? highlightText : mutedText
                          } transition-colors duration-200`}
                        >
                          <MorphingRedirectIcon isHovered={isHovered} />
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </section>

              {/* 4. Minimal Connect Bar (Elsewhere [LinkedIn, X, Medium, Resume] on left; Email opposite on right) */}
              <footer
                data-bird-perch="footer-divider"
                data-bird-perch-kind="line"
                onMouseLeave={() => {
                  if (!isTouchDevice) setHoveredFooterId(null);
                }}
                className={`relative pt-4 border-t ${borderClass} flex flex-nowrap items-center justify-between gap-2 text-[12px] sm:text-[13px]`}
              >
                {/* Full-Content-Width Elsewhere Liquid-Glass Popover Menu (46px thumb-friendly rows) */}
                <AnimatePresence>
                  {isConnectOpen && (
                    <motion.div
                      ref={connectPanelRef}
                      role="menu"
                      aria-label="Find me on links"
                      onMouseLeave={() => setHoveredSocialId(null)}
                      initial={{
                        opacity: 0,
                        y: 6,
                        scale: 0.992,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        transition: {
                          opacity: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
                          y: { duration: 0.34, ease: [0.16, 1, 0.3, 1] },
                          scale: { duration: 0.34, ease: [0.16, 1, 0.3, 1] },
                        },
                      }}
                      exit={{
                        opacity: 0,
                        y: 4,
                        scale: 0.994,
                        transition: {
                          duration: 0.2,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      }}
                      className={`absolute left-0 right-0 bottom-[calc(100%+12px)] z-40 origin-bottom overflow-hidden w-full p-2 rounded-[20px] backdrop-blur-[24px] backdrop-saturate-[1.6] flex flex-col gap-1 will-change-[transform,opacity] ${
                        isDark
                          ? 'bg-gradient-to-br from-white/[0.14] via-slate-200/[0.06] to-white/[0.10] border border-white/[0.09] shadow-[0_18px_42px_-12px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(255,255,255,0.12),inset_0_-1px_0_rgba(255,255,255,0.04)]'
                          : 'bg-gradient-to-br from-white/92 via-white/85 to-[#F8FAFC]/88 border border-black/[0.08] shadow-[0_18px_42px_-12px_rgba(15,23,42,0.14),0_2px_8px_-2px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(15,23,42,0.03)]'
                      }`}
                    >
                      {/* Soft diagonal frosted light diffusion across the glass surface */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 rounded-[20px] bg-gradient-to-br ${
                          isDark
                            ? 'from-white/[0.14] via-transparent to-white/[0.06]'
                            : 'from-white/60 via-transparent to-white/25'
                        }`}
                      />
                      {elsewhereLinks.map((item, idx) => {
                        const isItemHovered = hoveredSocialId === item.id;
                        const isItemDimmed =
                          hoveredSocialId !== null && !isItemHovered;
                        return (
                          <React.Fragment key={item.id}>
                            {item.isResume && (
                              <div
                                aria-hidden="true"
                                className={`relative z-10 mx-2 my-1 h-px ${
                                  isDark ? 'bg-white/[0.08]' : 'bg-black/[0.07]'
                                }`}
                              />
                            )}
                            <motion.a
                              role="menuitem"
                              href={item.href}
                              target="_blank"
                              rel="noreferrer"
                              download={item.download}
                              initial={{ opacity: 0, y: 4 }}
                              animate={{
                                opacity: isItemDimmed ? 0.56 : 1,
                                y: 0,
                              }}
                              transition={{
                                opacity: {
                                  duration: 0.16,
                                  ease: 'easeOut',
                                },
                                y: {
                                  duration: 0.3,
                                  delay: idx * 0.018,
                                  ease: [0.16, 1, 0.3, 1],
                                },
                              }}
                              whileTap={{ scale: 0.985 }}
                              onPointerDown={(e) => {
                                if (e.pointerType === 'touch') {
                                  pulseSocialTouch(item.id);
                                }
                              }}
                              onMouseEnter={() => {
                                if (!isTouchDevice) {
                                  setHoveredSocialId(item.id);
                                }
                              }}
                              onFocus={() => setHoveredSocialId(item.id)}
                              onBlur={() => setHoveredSocialId(null)}
                              onClick={() => {
                                setIsConnectOpen(false);
                                setHoveredSocialId(null);
                              }}
                              className={`relative z-10 min-h-[46px] px-3.5 py-2.5 rounded-xl flex items-center justify-between gap-3 text-[14px] transition-colors duration-150 ${
                                isDark
                                  ? isItemHovered
                                    ? 'text-white'
                                    : 'text-white/95'
                                  : isItemHovered
                                  ? 'text-[#111111]'
                                  : 'text-[#171717]'
                              }`}
                            >
                              {isItemHovered && (
                                <motion.span
                                  layoutId="elsewhere-row-pill"
                                  className={`absolute inset-0 rounded-xl z-0 ${
                                    isDark
                                      ? 'bg-white/[0.13]'
                                      : 'bg-black/[0.05]'
                                  }`}
                                  transition={{
                                    type: 'spring',
                                    stiffness: 480,
                                    damping: 34,
                                    mass: 0.55,
                                  }}
                                />
                              )}
                              <span className="relative z-10 inline-flex items-center gap-3 min-w-0">
                                <motion.span
                                  animate={{
                                    scale: isItemHovered ? 1.08 : 1,
                                    y: isItemHovered ? -0.5 : 0,
                                  }}
                                  transition={{
                                    type: 'spring',
                                    stiffness: 440,
                                    damping: 26,
                                  }}
                                  className={`w-4 h-4 inline-flex items-center justify-center shrink-0 ${
                                    isDark ? 'text-white' : 'text-[#171717]'
                                  }`}
                                >
                                  {item.icon}
                                </motion.span>
                                <motion.span
                                  animate={{ x: isItemHovered ? 2 : 0 }}
                                  transition={{
                                    type: 'spring',
                                    stiffness: 440,
                                    damping: 28,
                                  }}
                                  className={`font-medium truncate ${
                                    isDark ? 'text-white' : 'text-[#171717]'
                                  }`}
                                >
                                  <span>{item.label}</span>
                                  {item.handle && (
                                    <span
                                      className={`font-normal transition-colors duration-150 ${
                                        isDark
                                          ? isItemHovered
                                            ? 'text-white/70'
                                            : 'text-white/55'
                                          : isItemHovered
                                          ? 'text-[#525252]'
                                          : 'text-[#737373]'
                                      }`}
                                    >
                                      , {item.handle}
                                    </span>
                                  )}
                                </motion.span>
                              </span>

                              <motion.span
                                animate={{
                                  opacity: isItemHovered
                                    ? 0.95
                                    : item.isResume
                                    ? 0.72
                                    : 0.62,
                                  x: isItemHovered ? 0 : -2,
                                }}
                                transition={{
                                  duration: 0.18,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                className={`relative z-10 inline-flex items-center shrink-0 ${
                                  isDark ? 'text-white' : 'text-[#171717]'
                                }`}
                              >
                                {item.isResume ? (
                                  <Download className="w-3.5 h-3.5" />
                                ) : (
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                )}
                              </motion.span>
                            </motion.a>
                          </React.Fragment>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex items-center -ml-2.5 shrink-0">
                  {/* Elsewhere Trigger */}
                  <div
                    ref={connectMenuRef}
                    className="relative"
                    onMouseEnter={() => {
                      if (!isTouchDevice) setHoveredFooterId('elsewhere');
                    }}
                    onMouseLeave={() => {
                      if (!isTouchDevice) {
                        setHoveredFooterId((prev) =>
                          prev === 'elsewhere' ? null : prev
                        );
                      }
                    }}
                  >
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      onPointerDown={(e) => {
                        if (e.pointerType === 'touch') {
                          pulseFooterTouch('elsewhere', !isConnectOpen);
                        }
                      }}
                      onClick={() => {
                        setIsConnectOpen((prev) => {
                          const next = !prev;
                          if (!next) {
                            setHoveredSocialId(null);
                            if (isTouchDevice) {
                              pulseFooterTouch('elsewhere', false);
                            }
                          }
                          return next;
                        });
                      }}
                      onFocus={() => {
                        if (!isTouchDevice) setHoveredFooterId('elsewhere');
                      }}
                      onBlur={() => {
                        if (!isTouchDevice) setHoveredFooterId(null);
                      }}
                      aria-expanded={isConnectOpen}
                      aria-haspopup="menu"
                      className={`relative min-h-[40px] sm:min-h-[34px] px-2.5 py-1.5 rounded-md inline-flex items-center gap-1.5 whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                        hoveredFooterId === 'elsewhere' || isConnectOpen
                          ? `${highlightText} font-medium`
                          : hoveredFooterId !== null
                          ? `${mutedText} opacity-40`
                          : highlightText
                      }`}
                    >
                      {(hoveredFooterId === 'elsewhere' ||
                        (isConnectOpen && hoveredFooterId !== 'email')) && (
                        <motion.span
                          layoutId="footer-hover-pill"
                          className={`absolute inset-0 rounded-md ${pillBg} -z-10`}
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 32,
                            mass: 0.65,
                          }}
                        />
                      )}
                      <span>Find me on</span>
                      <motion.span
                        animate={{
                          x:
                            hoveredFooterId === 'elsewhere' || isConnectOpen
                              ? 1
                              : 0,
                          y:
                            hoveredFooterId === 'elsewhere' || isConnectOpen
                              ? -1
                              : 0,
                          scale:
                            hoveredFooterId === 'elsewhere' || isConnectOpen
                              ? 1.08
                              : 1,
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 22,
                        }}
                        className="inline-flex items-center opacity-70"
                      >
                        <svg
                          width="13.5"
                          height="13.5"
                          viewBox="0 0 18 18"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          aria-hidden="true"
                          className="overflow-visible -rotate-45"
                        >
                          <line
                            x1="4"
                            y1="9"
                            x2="13.5"
                            y2="9"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                          />
                          <line
                            x1="7.5"
                            y1="4"
                            x2="13.75"
                            y2="9"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                          />
                          <line
                            x1="7.5"
                            y1="14"
                            x2="13.75"
                            y2="9"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                          />
                        </svg>
                      </motion.span>
                    </motion.button>
                  </div>
                </div>

                {/* Email button */}
                <div className="relative ml-auto -mr-2.5 min-w-0 flex flex-col items-end">
                  <AnimatePresence>
                    {copiedEmail && (
                      <motion.div
                        role="status"
                        aria-live="polite"
                        initial={{ opacity: 0, y: 6, scale: 0.96 }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          scale: 1,
                          transition: {
                            duration: 0.22,
                            ease: [0.16, 1, 0.3, 1],
                          },
                        }}
                        exit={{
                          opacity: 0,
                          y: 4,
                          scale: 0.97,
                          transition: {
                            duration: 0.18,
                            ease: [0.22, 1, 0.36, 1],
                          },
                        }}
                        className={`pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[calc(100%+10px)] z-40 px-3 py-1.5 rounded-full backdrop-blur-xl inline-flex items-center gap-1.5 whitespace-nowrap text-[12.5px] font-medium will-change-[transform,opacity] ${
                          isDark
                            ? 'bg-gradient-to-br from-white/[0.16] via-slate-200/[0.08] to-white/[0.12] text-[#F4F4F5] border border-white/[0.12] shadow-[0_10px_28px_-8px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.16)]'
                            : 'bg-white/92 text-[#171717] border border-black/[0.08] shadow-[0_10px_28px_-8px_rgba(15,23,42,0.16),0_2px_6px_-1px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.95)]'
                        }`}
                      >
                        <span>Mail copied</span>
                        <Check className="w-3.5 h-3.5 shrink-0" />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    type="button"
                    onPointerDown={(e) => {
                      if (e.pointerType === 'touch') {
                        pulseFooterTouch('email', false);
                      }
                    }}
                    onClick={handleCopyEmail}
                    onMouseEnter={() => {
                      if (!isTouchDevice) setHoveredFooterId('email');
                    }}
                    onFocus={() => {
                      if (!isTouchDevice) setHoveredFooterId('email');
                    }}
                    onBlur={() => {
                      if (!isTouchDevice) setHoveredFooterId(null);
                    }}
                    className={`relative max-w-full min-h-[40px] sm:min-h-[34px] px-2.5 py-1.5 rounded-md inline-flex items-center gap-1.5 whitespace-nowrap select-text transition-all duration-200 cursor-pointer ${
                      hoveredFooterId === 'email' || copiedEmail
                        ? `${highlightText} font-medium`
                        : hoveredFooterId !== null
                        ? `${mutedText} opacity-40`
                        : highlightText
                    }`}
                  >
                    {hoveredFooterId === 'email' && (
                      <motion.span
                        layoutId="footer-hover-pill"
                        className={`absolute inset-0 rounded-md ${pillBg} -z-10`}
                        transition={{
                          type: 'spring',
                          stiffness: 440,
                          damping: 30,
                        }}
                      />
                    )}
                    <span className="select-text truncate">
                      {DESIGNER_INFO.email}
                    </span>
                    <motion.span
                      animate={{
                        scale:
                          hoveredFooterId === 'email' || copiedEmail ? 1.12 : 1,
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 440,
                        damping: 22,
                      }}
                      className="inline-flex items-center shrink-0"
                    >
                      {copiedEmail ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3 h-3 opacity-60" />
                      )}
                    </motion.span>
                  </motion.button>
                </div>
              </footer>
            </div>
          </main>

          {/* Full-bleed Windy Grassland Animated Footer Background */}
          <div
            aria-hidden="true"
            className="windy-grassland-footer absolute inset-x-0 bottom-0 pointer-events-none select-none z-[1] w-full h-[clamp(220px,32vh,320px)]"
          >
            <WindyGrassland theme={theme} />
          </div>
        </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile & iPad/Tablet Floating Bottom Scroll Island (benji.org/stageshow style) */}
      <Suspense fallback={null}>
        <AnimatePresence>
          {activeProject && projectSections.length > 0 && (
            <BottomScrollIsland
              key={`bottom-island-${activeProject.id}`}
              theme={theme}
              projectTitle={activeProject.title}
              sections={projectSections}
              activeSectionId={activeSectionId}
              scrollContainerRef={scrollContainerRef}
              onSelectSection={scrollToTopic}
              onScrollToTop={scrollToTop}
              onBackHome={closeProjectPage}
            />
          )}
        </AnimatePresence>
      </Suspense>
    </div>
  );
}
