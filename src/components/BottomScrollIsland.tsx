import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CornerDownLeft, ChevronUp } from 'lucide-react';
import { CaseStudySection } from '../data/portfolioData.ts';

interface BottomScrollIslandProps {
  theme: 'dark' | 'light';
  projectTitle: string;
  sections: CaseStudySection[];
  activeSectionId: string;
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
  onSelectSection: (sectionId: string) => void;
  onScrollToTop: () => void;
  onBackHome: () => void;
}

const PROGRESS_RADIUS = 6;
const PROGRESS_CIRCUMFERENCE = 2 * Math.PI * PROGRESS_RADIUS; // ~37.699px (exact benji.org ring geometry)

export const BottomScrollIsland: React.FC<BottomScrollIslandProps> = React.memo(({
  theme,
  projectTitle,
  sections,
  activeSectionId,
  scrollContainerRef,
  onSelectSection,
  onScrollToTop,
  onBackHome,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [rollDirection, setRollDirection] = useState<1 | -1>(1);
  const [backTapped, setBackTapped] = useState(false);
  const [pillTapped, setPillTapped] = useState(false);

  const progressCircleRef = useRef<SVGCircleElement | null>(null);
  const scrollPercentRef = useRef<HTMLSpanElement | null>(null);
  const latestPercentRef = useRef<number>(0);
  const prevIndexRef = useRef<number>(0);
  const islandRef = useRef<HTMLDivElement | null>(null);
  const tapTimerRef = useRef<{ back: number | null; pill: number | null }>({
    back: null,
    pill: null,
  });

  useEffect(() => {
    return () => {
      if (tapTimerRef.current.back !== null) {
        window.clearTimeout(tapTimerRef.current.back);
      }
      if (tapTimerRef.current.pill !== null) {
        window.clearTimeout(tapTimerRef.current.pill);
      }
    };
  }, []);

  const triggerBackTapPulse = () => {
    if (tapTimerRef.current.back !== null) {
      window.clearTimeout(tapTimerRef.current.back);
    }
    setBackTapped(true);
    tapTimerRef.current.back = window.setTimeout(() => {
      setBackTapped(false);
      tapTimerRef.current.back = null;
    }, 260);
  };

  const triggerPillTapPulse = () => {
    if (tapTimerRef.current.pill !== null) {
      window.clearTimeout(tapTimerRef.current.pill);
    }
    setPillTapped(true);
    tapTimerRef.current.pill = window.setTimeout(() => {
      setPillTapped(false);
      tapTimerRef.current.pill = null;
    }, 240);
  };

  const isDark = theme === 'dark';

  const activeIndex = Math.max(
    0,
    sections.findIndex((s) => s.id === activeSectionId)
  );
  const activeSection = sections[activeIndex] ?? sections[0];

  // Track section scroll direction so the pill title rolls upward when advancing and downward when returning
  useEffect(() => {
    if (activeIndex !== prevIndexRef.current) {
      setRollDirection(activeIndex > prevIndexRef.current ? 1 : -1);
      prevIndexRef.current = activeIndex;
    }
  }, [activeIndex]);

  // Reset open state when switching projects
  useEffect(() => {
    setIsOpen(false);
    setHoveredId(null);
    prevIndexRef.current = 0;
  }, [projectTitle]);

  // Real-time 60fps SVG ring progress bound directly to the case study scroll container
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const maxScroll = Math.max(
        1,
        container.scrollHeight - container.clientHeight
      );
      const progress = Math.max(0, Math.min(1, container.scrollTop / maxScroll));

      if (progressCircleRef.current) {
        progressCircleRef.current.style.strokeDashoffset = `${
          PROGRESS_CIRCUMFERENCE * (1 - progress)
        }`;
      }

      const pct = Math.round(progress * 100);
      latestPercentRef.current = pct;
      if (scrollPercentRef.current) {
        scrollPercentRef.current.textContent = `${pct}%`;
      }
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    container.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      container.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [scrollContainerRef, projectTitle, sections.length]);

  // Close island on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleRowSelect = (sectionId: string) => {
    onSelectSection(sectionId);
    setIsOpen(false);
    setHoveredId(null);
  };

  const handleHeaderTopClick = () => {
    onScrollToTop();
    setIsOpen(false);
    setHoveredId(null);
  };

  // Authentic benji.org/stageshow liquid frosted glass styling adapted for both Light & Dark themes
  const glassSurface = isDark
    ? isOpen
      ? 'bg-[#19191C]/92 text-[#EDEDED] border border-white/[0.12] shadow-[0_0_0_0.5px_rgba(255,255,255,0.08),0_4px_12px_rgba(0,0,0,0.4),0_18px_42px_-10px_rgba(0,0,0,0.72),inset_0_1px_1px_rgba(255,255,255,0.16),inset_0_-8px_12px_-10px_rgba(0,0,0,0.45)]'
      : 'bg-[#19191C]/76 text-[#EDEDED] border border-white/[0.11] shadow-[0_0_0_0.5px_rgba(255,255,255,0.08),0_2px_6px_rgba(0,0,0,0.34),0_14px_34px_-10px_rgba(0,0,0,0.62),inset_0_1px_1px_rgba(255,255,255,0.15),inset_0_-8px_12px_-10px_rgba(0,0,0,0.4)]'
    : isOpen
    ? 'bg-[#FDFDFB]/92 text-[#171717] border border-black/[0.08] shadow-[0_0_0_0.5px_rgba(0,0,0,0.06),0_2px_4px_rgba(0,0,0,0.05),0_10px_22px_-6px_rgba(0,0,0,0.1),0_22px_44px_-12px_rgba(0,0,0,0.18),inset_0_1px_1px_rgba(255,255,255,0.95),inset_0_-8px_12px_-10px_rgba(0,0,0,0.06)]'
    : 'bg-[#FDFDFB]/74 text-[#171717] border border-black/[0.07] shadow-[0_0_0_0.5px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04),0_6px_14px_-4px_rgba(0,0,0,0.08),0_18px_40px_-12px_rgba(0,0,0,0.15),inset_0_1px_1px_rgba(255,255,255,0.92),inset_0_-8px_12px_-10px_rgba(0,0,0,0.06)]';

  const backButtonSurface = isDark
    ? 'bg-[#19191C]/78 text-[#A1A1AA] hover:text-[#FFFFFF] hover:bg-[#232327]/90 border border-white/[0.11] shadow-[0_0_0_0.5px_rgba(255,255,255,0.08),0_2px_6px_rgba(0,0,0,0.34),0_14px_34px_-10px_rgba(0,0,0,0.62),inset_0_1px_1px_rgba(255,255,255,0.15)]'
    : 'bg-[#FDFDFB]/74 text-[#52525B] hover:text-[#171717] hover:bg-white/90 border border-black/[0.07] shadow-[0_0_0_0.5px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04),0_6px_14px_-4px_rgba(0,0,0,0.08),0_18px_40px_-12px_rgba(0,0,0,0.15),inset_0_1px_1px_rgba(255,255,255,0.92)]';

  const rowMarkBg = isDark ? 'bg-white/[0.09]' : 'bg-black/[0.055]';
  const dividerBg = isDark ? 'bg-white/[0.09]' : 'bg-black/[0.08]';
  const inactiveRowText = isDark
    ? 'text-[#A1A1AA] hover:text-[#FFFFFF]'
    : 'text-[#666666] hover:text-[#171717]';
  const activeRowText = isDark
    ? 'text-[#FFFFFF] font-medium'
    : 'text-[#171717] font-medium';
  const metaText = isDark ? 'text-[#71717A]' : 'text-[#8E8E96]';

  const ringTrackStroke = isDark ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.15)';
  const ringProgressStroke = isDark ? '#EDEDED' : '#171717';

  return (
    <>
      {/* Subtle tap-outside backdrop strictly when the TOC island is expanded */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="island-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 z-30 xl:hidden bg-black/[0.04] dark:bg-black/[0.18]"
          />
        )}
      </AnimatePresence>

      {/* Bottom Floating Dock (Mobile & iPad / Tablet Only; Desktop retains left Index sidebar) */}
      <div className="fixed inset-x-0 bottom-5 sm:bottom-6 z-40 xl:hidden flex justify-center items-end gap-2 px-4 pb-[env(safe-area-inset-bottom)] pointer-events-none select-none">
        {/* Matching Liquid-Glass Circular Back-to-Home Button (.en-back) */}
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 10, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.94 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          onPointerDown={triggerBackTapPulse}
          onClick={onBackHome}
          aria-label="Back to home"
          className={`pointer-events-auto relative shrink-0 w-10 h-10 rounded-full grid place-items-center backdrop-blur-[18px] backdrop-saturate-[1.7] transition-colors duration-200 cursor-pointer ${backButtonSurface} ${
            backTapped ? (isDark ? '!text-[#FFFFFF] !bg-[#28282D]/95' : '!text-[#171717] !bg-white/95') : ''
          }`}
        >
          <motion.span
            animate={{ x: backTapped ? -2 : 0 }}
            transition={{ type: 'spring', stiffness: 460, damping: 24 }}
            className="inline-flex items-center justify-center"
          >
            <CornerDownLeft className="w-4 h-4" />
          </motion.span>
        </motion.button>

        {/* Morphing Liquid-Glass Scroll Progress & Table-of-Contents Island (.en-island) */}
        <motion.div
          ref={islandRef}
          layout
          initial={{ opacity: 0, y: 10, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.96 }}
          transition={{
            layout: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
            opacity: { duration: 0.28 },
            y: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
          }}
          className={`pointer-events-auto relative overflow-hidden rounded-[20px] backdrop-blur-[18px] backdrop-saturate-[1.7] transition-colors duration-250 ${glassSurface} ${
            isOpen
              ? 'w-[min(292px,calc(100vw-88px))]'
              : 'max-w-[calc(100vw-88px)]'
          }`}
        >
          {/* Expanded Section List Drawer (.en-island-view) */}
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                key="island-list-view"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{
                  height: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.22, ease: 'easeOut' },
                }}
                className="overflow-hidden"
              >
                <div className="px-1.5 pt-2 pb-1.5">
                  {/* Quiet project title button (scrolls back to top) */}
                  <button
                    type="button"
                    onClick={handleHeaderTopClick}
                    className={`w-full px-3 pt-1 pb-1.5 flex items-center justify-between text-[11.5px] tracking-[-0.01em] text-left transition-colors cursor-pointer ${metaText} hover:opacity-100`}
                  >
                    <span className="truncate font-medium">{projectTitle}</span>
                    <span
                      ref={scrollPercentRef}
                      className="tabular-nums opacity-75 shrink-0 ml-2"
                    >
                      {latestPercentRef.current}%
                    </span>
                  </button>

                  {/* Scrollable Ordered Section List */}
                  <ol
                    aria-label="Case study sections"
                    onMouseLeave={() => setHoveredId(null)}
                    className="relative max-h-[48vh] overflow-y-auto no-scrollbar space-y-0.5"
                  >
                    {sections.map((section) => {
                      const isCurrent = section.id === activeSectionId;
                      const isHighlighted =
                        hoveredId !== null
                          ? hoveredId === section.id
                          : isCurrent;

                      return (
                        <li key={section.id} className="relative">
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.975 }}
                            onPointerDown={() => setHoveredId(section.id)}
                            onClick={() => handleRowSelect(section.id)}
                            onMouseEnter={() => setHoveredId(section.id)}
                            onFocus={() => setHoveredId(section.id)}
                            aria-current={isCurrent ? 'true' : undefined}
                            className={`relative w-full pl-7 pr-3 py-1.5 rounded-[14px] text-[13px] leading-[1.35] text-left tracking-[-0.008em] transition-colors duration-150 cursor-pointer flex items-center ${
                              isCurrent ? activeRowText : inactiveRowText
                            }`}
                          >
                            {isHighlighted && (
                              <motion.span
                                layoutId="bottom-island-row-mark"
                                className={`absolute inset-0 rounded-[14px] ${rowMarkBg} -z-10`}
                                transition={{
                                  type: 'spring',
                                  stiffness: 460,
                                  damping: 32,
                                }}
                              />
                            )}

                            {/* Active section checkmark matching benji.org/stageshow */}
                            {isCurrent && (
                              <motion.svg
                                initial={{ opacity: 0, scale: 0.7 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{
                                  duration: 0.18,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                viewBox="0 0 16 16"
                                fill="none"
                                aria-hidden="true"
                                className="absolute left-2 w-3.5 h-3.5 shrink-0"
                              >
                                <path
                                  d="M3.5 8.5l3 3 6-7"
                                  stroke="currentColor"
                                  strokeWidth="1.75"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </motion.svg>
                            )}

                            <span className="truncate">{section.title}</span>
                          </motion.button>
                        </li>
                      );
                    })}
                  </ol>
                </div>

                {/* Hairline separator between list & anchored bottom pill footer */}
                <div className={`mx-3 h-px ${dividerBg}`} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Anchored Bottom Pill Trigger Bar (.en-island-foot) */}
          <motion.button
            layout="position"
            whileTap={{ scale: 0.97 }}
            type="button"
            onPointerDown={triggerPillTapPulse}
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-label={
              isOpen
                ? 'Close table of contents'
                : `Open table of contents, current section ${
                    activeSection?.title ?? projectTitle
                  }`
            }
            className={`w-full h-10 pl-3 pr-3.5 flex items-center justify-between gap-2.5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1668ff] rounded-[20px] transition-colors duration-150 ${
              pillTapped ? (isDark ? 'bg-white/[0.07]' : 'bg-black/[0.045]') : ''
            }`}
          >
            <span className="flex items-center gap-2 min-w-0">
              {/* Circular Scroll Progress Ring SVG (exact benji.org r=6 geometry) */}
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                aria-hidden="true"
                className="shrink-0 -rotate-90"
              >
                <circle
                  cx="8"
                  cy="8"
                  r={PROGRESS_RADIUS}
                  fill="none"
                  stroke={ringTrackStroke}
                  strokeWidth="2"
                />
                <circle
                  ref={progressCircleRef}
                  cx="8"
                  cy="8"
                  r={PROGRESS_RADIUS}
                  fill="none"
                  stroke={ringProgressStroke}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={PROGRESS_CIRCUMFERENCE}
                  strokeDashoffset={PROGRESS_CIRCUMFERENCE}
                />
              </svg>

              {/* Vertically Rolling Current Section Label (.en-roll) */}
              <span className="relative h-5 overflow-hidden flex items-center min-w-0">
                <AnimatePresence
                  mode="popLayout"
                  initial={false}
                  custom={rollDirection}
                >
                  <motion.span
                    key={activeSection?.id ?? 'default'}
                    custom={rollDirection}
                    variants={{
                      enter: (dir: number) => ({
                        y: dir * 13,
                        opacity: 0,
                        filter: 'blur(2px)',
                      }),
                      center: {
                        y: 0,
                        opacity: 1,
                        filter: 'blur(0px)',
                      },
                      exit: (dir: number) => ({
                        y: dir * -13,
                        opacity: 0,
                        filter: 'blur(2px)',
                      }),
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      duration: 0.34,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="block truncate text-[13px] font-medium tracking-[-0.008em] leading-[1.2]"
                  >
                    {activeSection?.title ?? projectTitle}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>

            {/* Subtle rotating chevron affordance */}
            <motion.span
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="shrink-0 opacity-55 flex items-center"
            >
              <ChevronUp className="w-3.5 h-3.5" />
            </motion.span>
          </motion.button>
        </motion.div>
      </div>
    </>
  );
});
