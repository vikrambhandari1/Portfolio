import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export interface MaybeAtHomeTopic {
  id: string;
  title: string;
}

export const MAYBE_AT_HOME_TOPICS: MaybeAtHomeTopic[] = [
  { id: 'overview', title: 'In short' },
  { id: 'buttons', title: 'The idea' },
  { id: 'entry', title: 'Order entry' },
  { id: 'creation', title: 'Order creation' },
  { id: 'consolidator', title: 'Consolidator' },
  { id: 'search', title: 'Account search' },
  { id: 'hours', title: 'Project hours' },
  { id: 'system', title: 'One system' },
  { id: 'tradeoffs', title: 'Trade-offs' },
];

interface MaybeAtHomeCaseStudyProps {
  theme: 'dark' | 'light';
}

interface LightboxState {
  src: string;
  alt: string;
}

interface MarkerSpec {
  n: string;
  label?: string;
  left: number;
  top: number;
  width: number;
  height: number;
}

interface KeyRowSpec {
  n: string;
  before: string;
  after: string;
}

interface BeforeAfterProps {
  windowTitle: string;
  beforeImg: string;
  beforeAlt: string;
  beforeAriaLabel: string;
  beforeMarkers: MarkerSpec[];
  afterImg: string;
  afterAlt: string;
  afterAriaLabel: string;
  afterMarkers: MarkerSpec[];
  keyRows: KeyRowSpec[];
  hint?: string;
  onOpenLightbox: (src: string, alt: string) => void;
}

interface ThemedVideoSpec {
  lightSrc: string;
  darkSrc: string;
  lightPoster: string;
  darkPoster: string;
}

const MEDIA = {
  screen: '/assets/aistudio/screen_d533c492.webp',
  laptopLight: '/assets/aistudio/laptop_88986275.webp',
  laptopDark: '/assets/aistudio/laptop-dark_26bcfb4a.webp',
  buttonsLight: '/assets/aistudio/buttons_5d65f099.webp',
  buttonsDark: '/assets/aistudio/buttons-dark_33c099c0.webp',
  old1: '/assets/aistudio/old1_a00e66da.webp',
  cmp1: '/assets/aistudio/cmp1_819b247e.webp',
  old2: '/assets/aistudio/old2_319b05c3.webp',
  cmp2: '/assets/aistudio/cmp2_ec151b48.webp',
  old3: '/assets/aistudio/old3_788ec8b1.webp',
  cmp3: '/assets/aistudio/cmp3_fe040020.webp',
  old4: '/assets/aistudio/old4_8b5e6e1f.webp',
  cmp4: '/assets/aistudio/cmp4_2e9099ab.webp',
  kit: '/assets/aistudio/kit_9b532e67.webp',
  statesLight: '/assets/aistudio/states_c9728327.webp',
  statesDark: '/assets/aistudio/states-dark_e7dd3c49.webp',
  videos: {
    entry: {
      lightSrc: '/assets/aistudio/entry_1d3605a5.mp4',
      darkSrc: '/assets/aistudio/entry-dark_c9980865.mp4',
      lightPoster: '/assets/aistudio/entry_f641f406.webp',
      darkPoster: '/assets/aistudio/entry-dark_f1ed1237.webp',
    },
    create: {
      lightSrc: '/assets/aistudio/create_a12679c1.mp4',
      darkSrc: '/assets/aistudio/create-dark_c6284ac1.mp4',
      lightPoster: '/assets/aistudio/create_8bb648bc.webp',
      darkPoster: '/assets/aistudio/create-dark_78b6530a.webp',
    },
    merge: {
      lightSrc: '/assets/aistudio/merge_c99ba178.mp4',
      darkSrc: '/assets/aistudio/merge-dark_56d5656d.mp4',
      lightPoster: '/assets/aistudio/merge_662df810.webp',
      darkPoster: '/assets/aistudio/merge-dark_83873165.webp',
    },
    search: {
      lightSrc: '/assets/aistudio/search_536dfe7f.mp4',
      darkSrc: '/assets/aistudio/search-dark_3c7e0361.mp4',
      lightPoster: '/assets/aistudio/search_f9052a5c.webp',
      darkPoster: '/assets/aistudio/search-dark_19e38eaf.webp',
    },
    hours: {
      lightSrc: '/assets/aistudio/hours_de8bffc0.mp4',
      darkSrc: '/assets/aistudio/hours-dark_a7b01942.mp4',
      lightPoster: '/assets/aistudio/hours_9101837c.webp',
      darkPoster: '/assets/aistudio/hours-dark_a8c4fa2c.webp',
    },
    theme: {
      lightSrc: '/assets/aistudio/theme_2f810d64.mp4',
      darkSrc: '/assets/aistudio/theme-dark_3a664ff2.mp4',
      lightPoster: '/assets/aistudio/theme_b9fe0bdd.webp',
      darkPoster: '/assets/aistudio/theme-dark_8f8fbb56.webp',
    },
  } satisfies Record<string, ThemedVideoSpec>,
} as const;

function buildSpotlightClipPath(markers: MarkerSpec[], activeKey: string | null) {
  if (!activeKey) return undefined;
  const active = markers.filter((m) => m.n === activeKey);
  if (active.length === 0) return undefined;
  const holes = active
    .map(
      (m) =>
        `,${m.left}% ${m.top}%,${m.left + m.width}% ${m.top}%,${m.left + m.width}% ${m.top + m.height}%,${m.left}% ${m.top + m.height}%,${m.left}% ${m.top}%,0% 0%`
    )
    .join('');
  return `polygon(evenodd,0% 0%,100% 0%,100% 100%,0% 100%,0% 0%${holes})`;
}

const KeyArrowIcon: React.FC = () => (
  <svg
    width="14"
    height="10"
    viewBox="0 0 14 10"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M1 5h12M9 1l4 4-4 4" />
  </svg>
);

const BeforeAfterSpotlight: React.FC<BeforeAfterProps> = ({
  windowTitle,
  beforeImg,
  beforeAlt,
  beforeAriaLabel,
  beforeMarkers,
  afterImg,
  afterAlt,
  afterAriaLabel,
  afterMarkers,
  keyRows,
  hint,
  onOpenLightbox,
}) => {
  const [pinned, setPinned] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const active = hovered ?? pinned;

  const beforeClip = buildSpotlightClipPath(beforeMarkers, active);
  const afterClip = buildSpotlightClipPath(afterMarkers, active);

  return (
    <figure>
      <div className="frame ba" data-on={active ?? undefined}>
        <div className="bx was">
          <span className="chip was">Before</span>
          <button
            className="win zm"
            type="button"
            aria-label={beforeAriaLabel}
            onClick={() => onOpenLightbox(beforeImg, beforeAlt)}
          >
            <span className="wbar">
              <i />
              <i />
              <i />
              <b>{windowTitle}</b>
            </span>
            <span className="shot">
              <img
                src={beforeImg}
                width={1650}
                height={1031}
                alt={beforeAlt}
                loading="lazy"
                decoding="async"
              />
              <span
                className="veil"
                style={beforeClip ? { clipPath: beforeClip } : undefined}
              />
              {beforeMarkers.map((m, idx) => (
                <span
                  key={`${m.n}-${idx}`}
                  className={`mk${active === m.n ? ' on' : ''}`}
                  data-n={m.n}
                  style={{
                    left: `${m.left}%`,
                    top: `${m.top}%`,
                    width: `${m.width}%`,
                    height: `${m.height}%`,
                  }}
                >
                  {m.label ? <i>{m.label}</i> : null}
                </span>
              ))}
            </span>
          </button>
        </div>

        <div className="bx now">
          <span className="chip now">Now</span>
          <button
            className="win zm"
            type="button"
            aria-label={afterAriaLabel}
            onClick={() => onOpenLightbox(afterImg, afterAlt)}
          >
            <span className="wbar">
              <i />
              <i />
              <i />
              <b>{windowTitle}</b>
            </span>
            <span className="shot">
              <img
                src={afterImg}
                width={1650}
                height={1031}
                alt={afterAlt}
                loading="lazy"
                decoding="async"
              />
              <span
                className="veil"
                style={afterClip ? { clipPath: afterClip } : undefined}
              />
              {afterMarkers.map((m, idx) => (
                <span
                  key={`${m.n}-${idx}`}
                  className={`mk${active === m.n ? ' on' : ''}`}
                  data-n={m.n}
                  style={{
                    left: `${m.left}%`,
                    top: `${m.top}%`,
                    width: `${m.width}%`,
                    height: `${m.height}%`,
                  }}
                >
                  {m.label ? <i>{m.label}</i> : null}
                </span>
              ))}
            </span>
          </button>
        </div>
      </div>

      <div className="key">
        {keyRows.map((row) => (
          <button
            key={row.n}
            type="button"
            aria-pressed={pinned === row.n}
            data-n={row.n}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setHovered(row.n);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') setHovered(null);
            }}
            onClick={() => setPinned((prev) => (prev === row.n ? null : row.n))}
          >
            <i>{row.n}</i>
            <span>{row.before}</span>
            <KeyArrowIcon />
            <b>{row.after}</b>
          </button>
        ))}
      </div>

      {hint ? <p className="hint">{hint}</p> : null}
    </figure>
  );
};

interface CaseVideoProps {
  spec: ThemedVideoSpec;
  theme: 'dark' | 'light';
  width: number;
  height: number;
  aspectRatio: string;
  ariaLabel: string;
  caption: React.ReactNode;
}

const CaseVideo: React.FC<CaseVideoProps> = ({
  spec,
  theme,
  width,
  height,
  aspectRatio,
  ariaLabel,
  caption,
}) => {
  const src = theme === 'dark' ? spec.darkSrc : spec.lightSrc;
  const poster = theme === 'dark' ? spec.darkPoster : spec.lightPoster;

  return (
    <figure>
      <div className="vf">
        <video
          data-cs-video="true"
          data-src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          width={width}
          height={height}
          style={{ ['--ar' as string]: aspectRatio }}
          aria-label={ariaLabel}
        />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
};

export const MaybeAtHomeCaseStudy: React.FC<MaybeAtHomeCaseStudyProps> = ({
  theme,
}) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const openLightbox = (src: string, alt: string) => {
    setLightbox({ src, alt });
  };

  const closeLightbox = () => {
    setLightbox(null);
  };

  const scrollToTopic = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    const target = document.getElementById(`topic-${id}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Close lightbox on Escape key
  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  // Swap video sources smoothly when light/dark theme changes, preserving playback time
  useEffect(() => {
    const container = rootRef.current;
    if (!container) return;
    const videos = Array.from(
      container.querySelectorAll<HTMLVideoElement>('video[data-cs-video]')
    );
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    videos.forEach((video) => {
      const nextSrc = video.dataset.src;
      if (!nextSrc) return;
      if (reducedMotion) {
        if (video.getAttribute('src') !== nextSrc) {
          video.src = nextSrc;
        }
        return;
      }
      if (video.getAttribute('src') && !video.currentSrc.endsWith(nextSrc)) {
        const currentTime = video.currentTime;
        const wasPlaying = !video.paused;
        video.src = nextSrc;
        video.load();
        const onMeta = () => {
          try {
            video.currentTime = currentTime;
          } catch {
            // Ignore seek failures before buffering completes
          }
          if (wasPlaying) {
            video.play().catch(() => {});
          }
        };
        video.addEventListener('loadedmetadata', onMeta, { once: true });
      }
    });
  }, [theme]);

  // Viewport-gated single-video playback + image decode pre-warming + scroll reveal
  useLayoutEffect(() => {
    const container = rootRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const videos = Array.from(
      container.querySelectorAll<HTMLVideoElement>('video[data-cs-video]')
    );
    const cleanups: Array<() => void> = [];

    const ensureVideoLoaded = (video: HTMLVideoElement) => {
      const targetSrc = video.dataset.src;
      if (!targetSrc || video.getAttribute('src')) return;
      video.preload = 'auto';
      video.src = targetSrc;
      video.load();
    };

    if (reducedMotion) {
      videos.forEach((video) => {
        video.controls = true;
        video.preload = 'none';
        if (video.dataset.src) video.src = video.dataset.src;
      });
    } else {
      const seen = new Map<HTMLVideoElement, number>();
      let current: HTMLVideoElement | null = null;

      const pickMostVisible = () => {
        let best: HTMLVideoElement | null = null;
        let maxRatio = 0.12;
        seen.forEach((ratio, video) => {
          if (ratio > maxRatio + (video === current ? -0.1 : 0)) {
            maxRatio = ratio;
            best = video;
          }
        });
        if (best === current) return;
        if (current) current.pause();
        current = best;
        if (best) {
          ensureVideoLoaded(best);
          (best as HTMLVideoElement).play().catch(() => {});
        }
      };

      const videoObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const video = entry.target as HTMLVideoElement;
            if (entry.isIntersecting) {
              ensureVideoLoaded(video);
            }
            seen.set(video, entry.intersectionRatio);
          });
          pickMostVisible();
        },
        { threshold: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1] }
      );

      videos.forEach((video) => videoObserver.observe(video));
      cleanups.push(() => {
        videoObserver.disconnect();
        if (current) current.pause();
      });

      // Gently pre-warm nearby videos in page order when saveData is not enabled
      const conn = (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection;
      if (!conn?.saveData) {
        let cancelled = false;
        const waitReady = (v: HTMLVideoElement) =>
          new Promise<void>((resolve) => {
            if (v.readyState > 3) {
              resolve();
              return;
            }
            const done = () => resolve();
            v.addEventListener('canplaythrough', done, { once: true });
            v.addEventListener('error', done, { once: true });
            window.setTimeout(done, 6000);
          });

        const queue = async () => {
          for (const v of videos) {
            if (cancelled) return;
            ensureVideoLoaded(v);
            await waitReady(v);
          }
        };

        const timer = window.setTimeout(() => {
          void queue();
        }, 600);

        cleanups.push(() => {
          cancelled = true;
          window.clearTimeout(timer);
        });
      }
    }

    // Pre-decode frame images ahead of scroll
    const frameImgs = Array.from(
      container.querySelectorAll<HTMLImageElement>('.frame img')
    );
    const imgObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            imgObserver.unobserve(img);
            if (typeof img.decode === 'function') {
              img.decode().catch(() => {});
            }
          }
        });
      },
      { rootMargin: '2500px 0px' }
    );
    frameImgs.forEach((img) => imgObserver.observe(img));
    cleanups.push(() => imgObserver.disconnect());

    // Gentle scroll reveal on sections below the fold
    if (!reducedMotion) {
      const revealEls = Array.from(
        container.querySelectorAll<HTMLElement>('section.band')
      );
      const vh = window.innerHeight || 900;
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              el.classList.remove('rv-pending');
              el.classList.add('in');
              revealObserver.unobserve(el);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
      );
      revealEls.forEach((el) => {
        el.classList.add('rv');
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.92) {
          el.classList.add('in');
        } else {
          el.classList.add('rv-pending');
          revealObserver.observe(el);
        }
      });
      cleanups.push(() => revealObserver.disconnect());
    }

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  const laptopSrc = theme === 'dark' ? MEDIA.laptopDark : MEDIA.laptopLight;
  const buttonsSrc = theme === 'dark' ? MEDIA.buttonsDark : MEDIA.buttonsLight;
  const statesSrc = theme === 'dark' ? MEDIA.statesDark : MEDIA.statesLight;

  return (
    <div ref={rootRef} className="redesigns-cs" data-theme={theme}>
      {/* Hero */}
      <header className="band hero" id="top">
        <div className="wrap">
          <div className="eyebrow hi">
            <span className="brand">
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                <rect width="20" height="20" rx="6" fill="#006e8c" />
                <path
                  d="M10 0h4a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6h-4z"
                  fill="#066afe"
                />
                <path
                  d="M10 2.5v15"
                  stroke="#fff"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
              Salesforce redesigns <span>· Product design case study</span>
            </span>
            <span>3 min read</span>
          </div>

          <h1 className="big hi">
            Crowded work screens, redesigned so the{' '}
            <em>next step is obvious</em>.
          </h1>

          <p className="lead hi">
            Five Salesforce screens where every field and button competed for
            attention. I redesigned them on my own, as proposals for the clients
            who use them.
          </p>

          <div className="stage hi">
            <button
              className="zm lapbtn"
              type="button"
              aria-label="Open the lens order screen full size"
              onClick={() =>
                openLightbox(MEDIA.screen, 'The redesigned lens order screen')
              }
            >
              <span className="lapimg">
                <img
                  fetchPriority="high"
                  src={laptopSrc}
                  width={1650}
                  height={1200}
                  alt="The redesigned lens order screen on a MacBook"
                />
              </span>
            </button>
          </div>

          <div className="stats hi">
            <div>
              <b>5 screens</b>
              <span>orders, accounts and hours</span>
            </div>
            <div>
              <b>21 states</b>
              <span>empty, open, error, success, in light and dark</span>
            </div>
            <div>
              <b>1 system</b>
              <span>16 shared Lightning components</span>
            </div>
            <div>
              <b>AA contrast</b>
              <span>on all active text, in both themes</span>
            </div>
          </div>

          <dl className="meta hi">
            <div>
              <dt>My role</dt>
              <dd>Product designer</dd>
            </div>
            <div>
              <dt>Team</dt>
              <dd>Solo</dd>
            </div>
            <div>
              <dt>Type of work</dt>
              <dd>Client proposals</dd>
            </div>
            <div>
              <dt>Platform</dt>
              <dd>Salesforce on desktop</dd>
            </div>
            <div>
              <dt>Design system</dt>
              <dd>Lightning (SLDS 2)</dd>
            </div>
            <div>
              <dt>Themes</dt>
              <dd>Light and dark</dd>
            </div>
          </dl>

          <div className="jump hi">
            <a
              className="go"
              href="#topic-entry"
              onClick={(e) => scrollToTopic(e, 'entry')}
            >
              See before and after ↓
            </a>
            <a href="#topic-entry" onClick={(e) => scrollToTopic(e, 'entry')}>
              Order entry
            </a>
            <a
              href="#topic-creation"
              onClick={(e) => scrollToTopic(e, 'creation')}
            >
              Order creation
            </a>
            <a
              href="#topic-consolidator"
              onClick={(e) => scrollToTopic(e, 'consolidator')}
            >
              Consolidator
            </a>
            <a href="#topic-search" onClick={(e) => scrollToTopic(e, 'search')}>
              Account search
            </a>
            <a href="#topic-hours" onClick={(e) => scrollToTopic(e, 'hours')}>
              Project hours
            </a>
          </div>
        </div>
      </header>

      {/* In short */}
      <section className="band scroll-mt-16" id="topic-overview">
        <div className="wrap">
          <h2>In short</h2>
          <div className="tldr">
            <div>
              <b>Problem</b>
              <p>
                Too many fields, five button colours and no clear place to
                start.
              </p>
            </div>
            <div>
              <b>What I did</b>
              <p>
                Put things in the order people work, and kept one main action
                per step.
              </p>
            </div>
            <div>
              <b>Result</b>
              <p>
                Five calmer screens on one Lightning system, in light and dark.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The idea in one picture */}
      <section className="band scroll-mt-16" id="topic-buttons">
        <div className="wrap">
          <h2>The idea in one picture</h2>
          <figure>
            <div className="frame flat">
              <img
                src={buttonsSrc}
                width={1520}
                height={580}
                alt="Eight buttons in five colours above, and the same eight actions in the redesign below"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption>
              <b>Same eight actions.</b> Blue moves the work forward. Red
              removes. The rest stays quiet.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 1. Taking a lens order */}
      <section className="band scroll-mt-16" id="topic-entry">
        <div className="wrap">
          <h2>1. Taking a lens order</h2>
          <p>A clerk enters many similar orders a day.</p>
          <BeforeAfterSpotlight
            windowTitle="Lens Orders"
            beforeImg={MEDIA.old1}
            beforeAlt="The original order entry screen"
            beforeAriaLabel="Open the original order entry screen full size"
            beforeMarkers={[
              { n: '1', label: '1', left: 61.82, top: 4.36, width: 37.58, height: 35.5 },
              { n: '2', label: '2', left: 6.0, top: 48.88, width: 44.3, height: 9.7 },
              { n: '3', label: '3', left: 64.3, top: 55.38, width: 34.79, height: 3.1 },
              { n: '3', left: 4.42, top: 92.63, width: 17.39, height: 2.91 },
            ]}
            afterImg={MEDIA.cmp1}
            afterAlt="The redesigned order entry screen"
            afterAriaLabel="Open the redesigned order entry screen full size"
            afterMarkers={[
              { n: '1', label: '1', left: 1.7, top: 55.87, width: 96.61, height: 5.24 },
              { n: '2', label: '2', left: 70.55, top: 19.4, width: 27.76, height: 34.53 },
              { n: '3', label: '3', left: 61.76, top: 12.9, width: 36.67, height: 3.78 },
              { n: '3', left: 78.97, top: 64.69, width: 18.3, height: 3.59 },
            ]}
            keyRows={[
              {
                n: '1',
                before: 'Nine address fields, always open',
                after: 'One checkbox opens them',
              },
              {
                n: '2',
                before: 'Two boxes for adding lines',
                after: 'One "Add to order" card',
              },
              {
                n: '3',
                before: 'Buttons scattered over the page',
                after: 'Page actions on top, row actions by the table',
              },
            ]}
            hint="Tap a row to spotlight that change on both screens."
            onOpenLightbox={openLightbox}
          />
          <CaseVideo
            spec={MEDIA.videos.entry}
            theme={theme}
            width={550}
            height={420}
            aspectRatio="550 / 420"
            ariaLabel="Choosing a priority, adding an order line, selecting it and cloning it"
            caption="Set the priority, add a line, tick it, clone it."
          />
        </div>
      </section>

      {/* 2. Describing the lens */}
      <section className="band scroll-mt-16" id="topic-creation">
        <div className="wrap">
          <h2>2. Describing the lens</h2>
          <p>
            One lens has dozens of measurements, most named in two or three
            letters.
          </p>
          <BeforeAfterSpotlight
            windowTitle="Lens Orders"
            beforeImg={MEDIA.old2}
            beforeAlt="The original order creation screen"
            beforeAriaLabel="Open the original order creation screen full size"
            beforeMarkers={[
              { n: '1', label: '1', left: 9.58, top: 21.14, width: 14.73, height: 3.39 },
              { n: '2', label: '2', left: 9.58, top: 32.49, width: 88.48, height: 12.32 },
              { n: '3', label: '3', left: 9.21, top: 46.36, width: 88.85, height: 29.68 },
            ]}
            afterImg={MEDIA.cmp2}
            afterAlt="The redesigned order creation screen"
            afterAriaLabel="Open the redesigned order creation screen full size"
            afterMarkers={[
              { n: '1', label: '1', left: 35.64, top: 37.83, width: 16.06, height: 3.69 },
              { n: '2', label: '2', left: 53.88, top: 36.18, width: 44.48, height: 28.52 },
              { n: '3', label: '3', left: 1.7, top: 66.44, width: 96.61, height: 33.17 },
            ]}
            keyRows={[
              {
                n: '1',
                before: 'The eye is a code: "OD - N"',
                after: 'Right eye or left eye',
              },
              {
                n: '2',
                before: 'Power in one long strip',
                after: 'Power in three clear rows',
              },
              {
                n: '3',
                before: 'Fields in rows, no headings',
                after: 'Grouped under plain headings',
              },
            ]}
            onOpenLightbox={openLightbox}
          />
          <CaseVideo
            spec={MEDIA.videos.create}
            theme={theme}
            width={550}
            height={420}
            aspectRatio="550 / 420"
            ariaLabel="Pressing Next with missing fields, fixing them, choosing an add-on and saving"
            caption="Errors count down as you fix them. Shaded fields fill themselves in."
          />
        </div>
      </section>

      {/* 3. Merging duplicate accounts */}
      <section className="band scroll-mt-16" id="topic-consolidator">
        <div className="wrap">
          <h2>3. Merging duplicate accounts</h2>
          <p>
            Pick one record to keep and merge the rest. It can&apos;t be undone.
          </p>
          <BeforeAfterSpotlight
            windowTitle="Account Care"
            beforeImg={MEDIA.old3}
            beforeAlt="The original account consolidator screen"
            beforeAriaLabel="Open the original account consolidator screen full size"
            beforeMarkers={[
              { n: '1', label: '1', left: 80.18, top: 21.44, width: 18.3, height: 3.2 },
              { n: '2', label: '2', left: 23.03, top: 35.21, width: 3.15, height: 57.13 },
              { n: '3', label: '3', left: 34.18, top: 31.81, width: 65.15, height: 65.96 },
            ]}
            afterImg={MEDIA.cmp3}
            afterAlt="The redesigned account consolidator screen"
            afterAriaLabel="Open the redesigned account consolidator screen full size"
            afterMarkers={[
              { n: '1', label: '1', left: 73.39, top: 12.9, width: 25.03, height: 3.78 },
              { n: '2', label: '2', left: 1.7, top: 38.12, width: 23.27, height: 48.98 },
              { n: '3', label: '3', left: 26.12, top: 34.53, width: 72.18, height: 64.99 },
            ]}
            keyRows={[
              {
                n: '1',
                before: 'Three buttons, all yellow',
                after: 'One filled button: Merge',
              },
              {
                n: '2',
                before: 'A yellow button on every row',
                after: 'Click the row itself',
              },
              {
                n: '3',
                before: 'Fifteen accounts, labels cut off',
                after: 'Full labels, kept record tinted',
              },
            ]}
            onOpenLightbox={openLightbox}
          />
          <CaseVideo
            spec={MEDIA.videos.merge}
            theme={theme}
            width={550}
            height={420}
            aspectRatio="550 / 420"
            ariaLabel="Comparing duplicate accounts, choosing the master record and confirming the merge"
            caption="Choose the record to keep, check, then merge."
          />
        </div>
      </section>

      {/* 4. Searching before creating */}
      <section className="band scroll-mt-16" id="topic-search">
        <div className="wrap">
          <h2>4. Searching before creating</h2>
          <p>
            The goal is to find the account that already exists, not make a
            second one.
          </p>
          <BeforeAfterSpotlight
            windowTitle="Sales"
            beforeImg={MEDIA.old4}
            beforeAlt="The original account search screen"
            beforeAriaLabel="Open the original account search screen full size"
            beforeMarkers={[
              { n: '1', label: '1', left: 13.27, top: 5.33, width: 85.94, height: 3.88 },
              { n: '2', label: '2', left: 35.33, top: 60.52, width: 63.82, height: 26.67 },
              { n: '3', label: '3', left: 34.73, top: 26.58, width: 64.48, height: 20.56 },
            ]}
            afterImg={MEDIA.cmp4}
            afterAlt="The redesigned account search screen"
            afterAriaLabel="Open the redesigned account search screen full size"
            afterMarkers={[
              { n: '1', label: '1', left: 7.03, top: 5.82, width: 28.85, height: 4.46 },
              { n: '2', label: '2', left: 26.67, top: 40.16, width: 71.64, height: 5.04 },
              { n: '3', label: '3', left: 26.67, top: 71.77, width: 71.64, height: 4.36 },
              { n: '3', left: 26.67, top: 85.06, width: 71.64, height: 4.36 },
            ]}
            keyRows={[
              {
                n: '1',
                before: 'More than a dozen menu items',
                after: 'Five',
              },
              {
                n: '2',
                before: 'Seven results that look equal',
                after: 'The best match stands out',
              },
              {
                n: '3',
                before: 'Nothing links the two lists',
                after: 'Likely duplicates light up too',
              },
            ]}
            onOpenLightbox={openLightbox}
          />
          <CaseVideo
            spec={MEDIA.videos.search}
            theme={theme}
            width={550}
            height={420}
            aspectRatio="550 / 420"
            ariaLabel="Searching with a missing name, entering it, reviewing matches and collapsing the panel"
            caption="A clear error, then results with one best match."
          />
        </div>
      </section>

      {/* 5. Planning study hours */}
      <section className="band scroll-mt-16" id="topic-hours">
        <div className="wrap">
          <h2>5. Planning study hours</h2>
          <p>
            A new page, so there&apos;s no &ldquo;before&rdquo;. Team leads
            compare hours worked with hours planned.
          </p>
          <CaseVideo
            spec={MEDIA.videos.hours}
            theme={theme}
            width={550}
            height={420}
            aspectRatio="550 / 420"
            ariaLabel="Entering a forecast, seeing totals update, expanding a role and saving"
            caption="Type a forecast and every total updates."
          />
          <ol className="steps">
            <li>
              <i>1</i>
              <div>
                <b>Only the open month can be edited</b>
                <span>Later months show a lock.</span>
              </div>
            </li>
            <li>
              <i>2</i>
              <div>
                <b>Over budget is written out</b>
                <span>An icon and &ldquo;1 over&rdquo;, not colour alone.</span>
              </div>
            </li>
            <li>
              <i>3</i>
              <div>
                <b>Open or close any level</b>
                <span>From phase, to role, to person.</span>
              </div>
            </li>
          </ol>
        </div>
      </section>

      {/* One system behind all five */}
      <section className="band scroll-mt-16" id="topic-system">
        <div className="wrap">
          <h2>One system behind all five</h2>
          <p>
            Built with Salesforce&apos;s own Lightning components, so it feels
            familiar and there&apos;s less to build.
          </p>
          <figure>
            <div className="frame">
              <img
                src={MEDIA.kit}
                width={1520}
                height={656}
                alt="Lightning buttons, fields, chips, badges, a path and a success message"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption>
              <b>The kit.</b> Sixteen shared components.
            </figcaption>
          </figure>
          <CaseVideo
            spec={MEDIA.videos.theme}
            theme={theme}
            width={550}
            height={476}
            aspectRatio="550 / 476"
            ariaLabel="Switching the order screen between light and dark mode"
            caption={
              <>
                <b>Light and dark.</b> One switch, and the whole screen follows.
              </>
            }
          />
          <figure>
            <div className="frame flat">
              <img
                src={statesSrc}
                width={1520}
                height={652}
                alt="Empty, error, calculated and success states"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption>
              <b>Every state is drawn.</b> 21 of them, not just the perfect one.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Choices with a cost */}
      <section
        className="band scroll-mt-16 pb-20"
        id="topic-tradeoffs"
      >
        <div className="wrap">
          <h2>Choices with a cost</h2>
          <ol className="steps">
            <li>
              <i>1</i>
              <div>
                <b>Fewer columns in the order table</b>
                <span>
                  Ten instead of sixteen. I&apos;d confirm the missing six with
                  clerks first.
                </span>
              </div>
            </li>
            <li>
              <i>2</i>
              <div>
                <b>A slower merge</b>
                <span>
                  One extra click, because it can&apos;t be undone.
                </span>
              </div>
            </li>
            <li>
              <i>3</i>
              <div>
                <b>No usage data</b>
                <span>
                  These are proposals, so I only claim what you can see.
                </span>
              </div>
            </li>
          </ol>
          <p>
            <small>
              The &ldquo;before&rdquo; screens are redrawn with sample data.
              Icons are Salesforce&apos;s Lightning icons, CC BY-ND 4.0.
            </small>
          </p>
        </div>
      </section>

      {/* Fullscreen Lightbox Portal */}
      {lightbox && typeof document !== 'undefined'
        ? createPortal(
            <div
              className="redesigns-lb"
              role="dialog"
              aria-modal="true"
              aria-label={lightbox.alt}
              onClick={closeLightbox}
            >
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                onClick={(e) => e.stopPropagation()}
              />
              <button
                type="button"
                aria-label="Close"
                onClick={closeLightbox}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="m2 2 10 10M12 2 2 12" />
                </svg>
              </button>
            </div>,
            document.body
          )
        : null}
    </div>
  );
};
