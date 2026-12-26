import React, { useEffect, useLayoutEffect, useRef } from 'react';

export interface TourMeAppTopic {
  id: string;
  title: string;
}

export const TOUR_ME_APP_TOPICS: TourMeAppTopic[] = [
  { id: 'overview', title: 'Overview' },
  { id: 'context', title: 'Context' },
  { id: 'kickoff', title: 'Kickoff' },
  { id: 'research', title: 'Research' },
  { id: 'ideas', title: 'Brainstorming' },
  { id: 'structure', title: 'Structure' },
  { id: 'wireframes', title: 'Wireframes' },
  { id: 'visual', title: 'Visual design' },
  { id: 'testing', title: 'Testing' },
  { id: 'iteration', title: 'Iteration' },
  { id: 'team', title: 'Working together' },
  { id: 'product', title: 'Final product' },
  { id: 'launch', title: 'Launch' },
  { id: 'learnings', title: 'Learnings' },
];

interface TourMeAppCaseStudyProps {
  theme: 'dark' | 'light';
}

const BRAND_MARK = '/assets/aistudio/mark_6765534f.png';

const VIDEOS = {
  hero: {
    light: '/assets/aistudio/hero_3e31678d.mp4',
    dark: '/assets/aistudio/hero-dark_d429b0db.mp4',
    posterLight: '/assets/aistudio/hero_ace02f31.webp',
    posterDark: '/assets/aistudio/hero-dark_3d55560c.webp',
  },
  projects: {
    light: '/assets/aistudio/projects_2afcad0f.mp4',
    dark: '/assets/aistudio/projects-dark_4af0d955.mp4',
    posterLight: '/assets/aistudio/projects_aff20029.webp',
    posterDark: '/assets/aistudio/projects-dark_adb86f1b.webp',
  },
  m_nav: {
    light: '/assets/aistudio/m_nav_e39fec9f.mp4',
    dark: '/assets/aistudio/m_nav-dark_d38e2549.mp4',
    posterLight: '/assets/aistudio/m_nav_1b975d52.webp',
    posterDark: '/assets/aistudio/m_nav-dark_d1b119f9.webp',
  },
  smart: {
    light: '/assets/aistudio/smart_4c0fb14c.mp4',
    dark: '/assets/aistudio/smart-dark_0e2cfc0a.mp4',
    posterLight: '/assets/aistudio/smart_ace02f31.webp',
    posterDark: '/assets/aistudio/smart-dark_3d55560c.webp',
  },
  m_tools: {
    light: '/assets/aistudio/m_tools_2cfb149a.mp4',
    dark: '/assets/aistudio/m_tools-dark_6e16d1a8.mp4',
    posterLight: '/assets/aistudio/m_tools_1b975d52.webp',
    posterDark: '/assets/aistudio/m_tools-dark_d1b119f9.webp',
  },
  files: {
    light: '/assets/aistudio/files_a73ea316.mp4',
    dark: '/assets/aistudio/files-dark_3d88f99c.mp4',
    posterLight: '/assets/aistudio/files_4552436e.webp',
    posterDark: '/assets/aistudio/files-dark_3d55560c.webp',
  },
  share: {
    light: '/assets/aistudio/share_5764f8f1.mp4',
    dark: '/assets/aistudio/share-dark_e4d6a3e1.mp4',
    posterLight: '/assets/aistudio/share_9a655bf4.webp',
    posterDark: '/assets/aistudio/share-dark_dd47968d.webp',
  },
  m_share: {
    light: '/assets/aistudio/m_share_d133bfec.mp4',
    dark: '/assets/aistudio/m_share-dark_db33c6d4.mp4',
    posterLight: '/assets/aistudio/m_share_9c82cb18.webp',
    posterDark: '/assets/aistudio/m_share-dark_f1d3b033.webp',
  },
  voice: {
    light: '/assets/aistudio/voice_4ab1e7d1.mp4',
    dark: '/assets/aistudio/voice-dark_97d117b5.mp4',
    posterLight: '/assets/aistudio/voice_eda5aec3.webp',
    posterDark: '/assets/aistudio/voice-dark_c604f816.webp',
  },
  m_voice: {
    light: '/assets/aistudio/m_voice_e17ad990.mp4',
    dark: '/assets/aistudio/m_voice-dark_9964576e.mp4',
    posterLight: '/assets/aistudio/m_voice_b31745ea.webp',
    posterDark: '/assets/aistudio/m_voice-dark_7d937b77.webp',
  },
  tokens: {
    light: '/assets/aistudio/tokens_66cbd61c.mp4',
    dark: '/assets/aistudio/tokens-dark_ff745f52.mp4',
    posterLight: '/assets/aistudio/tokens_ace02f31.webp',
    posterDark: '/assets/aistudio/tokens-dark_3d55560c.webp',
  },
  m_tokens: {
    light: '/assets/aistudio/m_tokens_f3c37e80.mp4',
    dark: '/assets/aistudio/m_tokens-dark_dce23d90.mp4',
    posterLight: '/assets/aistudio/m_tokens_9c82cb18.webp',
    posterDark: '/assets/aistudio/m_tokens-dark_f1d3b033.webp',
  },
  feedback: {
    light: '/assets/aistudio/feedback_df3e1404.mp4',
    dark: '/assets/aistudio/feedback-dark_6218df71.mp4',
    posterLight: '/assets/aistudio/feedback_ecc2fd69.webp',
    posterDark: '/assets/aistudio/feedback-dark_e6d96db1.webp',
  },
  m_chat: {
    light: '/assets/aistudio/m_chat_6b014a8a.mp4',
    dark: '/assets/aistudio/m_chat-dark_178e34a9.mp4',
    posterLight: '/assets/aistudio/m_chat_87605274.webp',
    posterDark: '/assets/aistudio/m_chat-dark_d1b119f9.webp',
  },
} as const;

type VideoKey = keyof typeof VIDEOS;

const IMAGES = {
  wire_desktop: {
    light: '/assets/aistudio/wire_desktop_4f9c3d53.webp',
    dark: '/assets/aistudio/wire_desktop-dark_191b2287.webp',
  },
  wire_mobile: {
    light: '/assets/aistudio/wire_mobile_82155b16.webp',
    dark: '/assets/aistudio/wire_mobile-dark_20dd374b.webp',
  },
  model: {
    light: '/assets/aistudio/model_65a08fbe.webp',
    dark: '/assets/aistudio/model-dark_57beaa55.webp',
  },
  welcome: {
    light: '/assets/aistudio/welcome_1cb61613.webp',
    dark: '/assets/aistudio/welcome-dark_f149bea8.webp',
  },
  tools_new: {
    light: '/assets/aistudio/tools_new_152a1e12.webp',
    dark: '/assets/aistudio/tools_new-dark_9e4b8577.webp',
  },
  delete: {
    light: '/assets/aistudio/delete_006175d1.webp',
    dark: '/assets/aistudio/delete-dark_8e37282e.webp',
  },
  settings: {
    light: '/assets/aistudio/settings_243c5128.webp',
    dark: '/assets/aistudio/settings-dark_4fc2ff4a.webp',
  },
  allowed: {
    light: '/assets/aistudio/allowed_88e016ae.webp',
    dark: '/assets/aistudio/allowed-dark_908fd765.webp',
  },
  mobile_before_after: {
    light: '/assets/aistudio/mobile_before_after_c6b5659f.webp',
    dark: '/assets/aistudio/mobile_before_after-dark_82fcb8eb.webp',
  },
  upload_m: {
    light: '/assets/aistudio/upload_m_3f5093d0.webp',
    dark: '/assets/aistudio/upload_m-dark_2d7f5cb9.webp',
  },
  prompt_share: {
    light: '/assets/aistudio/prompt_share_a0f79cd6.webp',
    dark: '/assets/aistudio/prompt_share-dark_cdc908c9.webp',
  },
  faq: {
    light: '/assets/aistudio/faq_0b36d3a8.webp',
    dark: '/assets/aistudio/faq-dark_688db0fb.webp',
  },
  hideall: {
    light: '/assets/aistudio/hideall_8d90d87a.webp',
    dark: '/assets/aistudio/hideall-dark_f75136a7.webp',
  },
} as const;

type ImageKey = keyof typeof IMAGES;

type ArStyle = React.CSSProperties & { '--ar'?: string };

interface BraidedVideoProps {
  id: VideoKey;
  theme: 'dark' | 'light';
  width: number;
  height: number;
  aspectRatio?: string;
  eager?: boolean;
  ariaLabel: string;
}

const BraidedVideo: React.FC<BraidedVideoProps> = ({
  id,
  theme,
  width,
  height,
  aspectRatio,
  eager = false,
  ariaLabel,
}) => {
  const asset = VIDEOS[id];
  const poster = theme === 'dark' ? asset.posterDark : asset.posterLight;
  const src = theme === 'dark' ? asset.dark : asset.light;
  const style: ArStyle | undefined = aspectRatio
    ? { '--ar': aspectRatio }
    : undefined;

  return (
    <div className="vf">
      <video
        data-braided-video={id}
        data-src={src}
        data-eager={eager ? 'true' : 'false'}
        poster={poster}
        muted
        loop
        playsInline
        preload={eager ? 'auto' : 'none'}
        width={width}
        height={height}
        style={style}
        aria-label={ariaLabel}
      />
    </div>
  );
};

interface BraidedPictureProps {
  id: ImageKey;
  theme: 'dark' | 'light';
  width: number;
  height: number;
  alt: string;
}

const BraidedPicture: React.FC<BraidedPictureProps> = ({
  id,
  theme,
  width,
  height,
  alt,
}) => {
  const asset = IMAGES[id];
  const src = theme === 'dark' ? asset.dark : asset.light;

  return (
    <div className="frame">
      <img
        src={src}
        width={width}
        height={height}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

export const TourMeAppCaseStudy: React.FC<TourMeAppCaseStudyProps> = ({
  theme,
}) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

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

  // GPU scroll-reveal + image pre-warming/decoding + viewport-gated video loading & playback
  useLayoutEffect(() => {
    const container = rootRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let isCancelled = false;
    const cleanups: Array<() => void> = [];

    // 1. Pre-warm & smoothly decode images
    const imgs = Array.from(container.querySelectorAll<HTMLImageElement>('img'));

    const revealImage = (img: HTMLImageElement) => {
      if (isCancelled) return;
      const finish = () => {
        if (isCancelled) return;
        requestAnimationFrame(() => {
          if (isCancelled) return;
          img.classList.remove('braided-img-loading');
          img.classList.add('braided-img-ready');
        });
      };
      if (typeof img.decode === 'function') {
        img.decode().then(finish, finish);
      } else {
        finish();
      }
    };

    const imgPrewarm = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            if (img.loading === 'lazy') img.loading = 'eager';
            imgPrewarm.unobserve(img);
          }
        });
      },
      { rootMargin: '1400px 0px 1400px 0px' }
    );

    imgs.forEach((img) => {
      if (img.complete && img.naturalWidth > 0) {
        revealImage(img);
      } else {
        img.classList.add('braided-img-loading');
        const onLoad = () => revealImage(img);
        const onError = () => {
          img.classList.remove('braided-img-loading');
          img.classList.add('braided-img-ready');
        };
        img.addEventListener('load', onLoad, { once: true });
        img.addEventListener('error', onError, { once: true });
        cleanups.push(() => {
          img.removeEventListener('load', onLoad);
          img.removeEventListener('error', onError);
        });
      }
      if (img.loading === 'lazy') imgPrewarm.observe(img);
    });
    cleanups.push(() => imgPrewarm.disconnect());

    // 2. Video loading (lookahead 1600px) & viewport-gated autoplay/pause
    const videos = Array.from(
      container.querySelectorAll<HTMLVideoElement>('video[data-braided-video]')
    );

    const ensureVideoLoaded = (v: HTMLVideoElement) => {
      const targetSrc = v.dataset.src;
      if (!targetSrc) return;
      if (v.getAttribute('src') !== targetSrc) {
        v.preload = prefersReduced ? 'none' : 'auto';
        v.setAttribute('src', targetSrc);
        v.load();
      }
    };

    const videoPreloadObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            ensureVideoLoaded(entry.target as HTMLVideoElement);
            videoPreloadObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '1600px 0px 1600px 0px' }
    );

    const videoPlayObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const v = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            ensureVideoLoaded(v);
            if (!prefersReduced) {
              const p = v.play();
              if (p) p.catch(() => {});
            }
          } else {
            v.pause();
          }
        });
      },
      { rootMargin: '80px 0px', threshold: 0 }
    );

    videos.forEach((v) => {
      if (prefersReduced) {
        v.controls = true;
        v.autoplay = false;
        ensureVideoLoaded(v);
      } else {
        if (v.dataset.eager === 'true') {
          ensureVideoLoaded(v);
          const p = v.play();
          if (p) p.catch(() => {});
        } else {
          videoPreloadObserver.observe(v);
        }
        videoPlayObserver.observe(v);
      }
    });

    cleanups.push(() => {
      videoPreloadObserver.disconnect();
      videoPlayObserver.disconnect();
    });

    // 3. Smooth GPU scroll reveals
    const revealEls = Array.from(container.querySelectorAll<HTMLElement>('.rv'));
    const viewportH = window.innerHeight || 900;

    if (prefersReduced) {
      revealEls.forEach((el) => {
        el.classList.remove('rv-pending');
        el.classList.add('in');
      });
    } else {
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
        { rootMargin: '0px 0px -6% 0px', threshold: 0.01 }
      );

      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < viewportH * 0.96) {
          el.classList.remove('rv-pending');
          el.classList.add('in');
        } else {
          el.classList.add('rv-pending');
          revealObserver.observe(el);
        }
      });

      cleanups.push(() => revealObserver.disconnect());
    }

    return () => {
      isCancelled = true;
      cleanups.forEach((fn) => fn());
    };
  }, []);

  // Seamlessly swap loaded video sources on light/dark theme toggle, preserving currentTime & playback state
  useEffect(() => {
    const container = rootRef.current;
    if (!container) return;

    const videos = Array.from(
      container.querySelectorAll<HTMLVideoElement>('video[data-braided-video]')
    );
    const cleanups: Array<() => void> = [];

    videos.forEach((v) => {
      const id = v.dataset.braidedVideo as VideoKey | undefined;
      if (!id || !VIDEOS[id]) return;
      const asset = VIDEOS[id];
      const nextSrc = theme === 'dark' ? asset.dark : asset.light;
      const nextPoster = theme === 'dark' ? asset.posterDark : asset.posterLight;

      v.poster = nextPoster;
      v.dataset.src = nextSrc;

      const currentSrc = v.getAttribute('src');
      if (currentSrc && currentSrc !== nextSrc) {
        const prevTime = v.currentTime;
        const wasPlaying = !v.paused;
        v.setAttribute('src', nextSrc);
        v.load();

        const onLoaded = () => {
          try {
            v.currentTime = prevTime;
          } catch {
            // Ignore seek failures before media duration is ready
          }
          if (wasPlaying) {
            const p = v.play();
            if (p) p.catch(() => {});
          }
        };

        v.addEventListener('loadedmetadata', onLoaded, { once: true });
        cleanups.push(() => v.removeEventListener('loadedmetadata', onLoaded));
      }
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [theme]);

  return (
    <article
      ref={rootRef}
      className="braided-cs"
      data-theme={theme}
    >
      {/* HERO */}
      <header className="band hero" id="top">
        <div className="eyebrow hi">
          <span className="brand">
            <img
              src={BRAND_MARK}
              width={79}
              height={96}
              alt=""
              referrerPolicy="no-referrer"
            />
            Braided <span>· Product design case study</span>
          </span>
          <span>17 min read</span>
        </div>

        <h1 className="big hi">
          Making a secure AI workspace feel as <em>easy as the chat app</em>{' '}
          people already love.
        </h1>

        <p className="lead hi">
          Teams kept leaving Braided for ChatGPT, even though Braided was the
          safe choice. Over a year, I helped rebuild it so{' '}
          <b>reading an answer, sharing a project and seeing what AI costs</b>{' '}
          each have an obvious place, on desktop and phone, in light and dark
          mode.
        </p>

        <div className="stage hi">
          <BraidedVideo
            id="hero"
            theme={theme}
            width={550}
            height={392}
            aspectRatio="550 / 392"
            eager
            ariaLabel="Choosing a model, turning on smart tools and sending a question in Braided"
          />
        </div>

        <div className="stats hi">
          <div>
            <b>~170</b>
            <span>screens in the final file</span>
          </div>
          <div>
            <b>2 × 2</b>
            <span>desktop and phone, light and dark</span>
          </div>
          <div>
            <b>4 jobs</b>
            <span>ask, organise, share, oversee, on one screen</span>
          </div>
          <div>
            <b>Oct 2025</b>
            <span>new interface live in production</span>
          </div>
        </div>

        <dl className="meta hi">
          <div>
            <dt>My role</dt>
            <dd>Product designer</dd>
          </div>
          <div>
            <dt>Team</dt>
            <dd>2 designers, 5 developers, 1 PM</dd>
          </div>
          <div>
            <dt>Timeline</dt>
            <dd>About 1 year</dd>
          </div>
          <div>
            <dt>Platform</dt>
            <dd>Web app, desktop and mobile</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>Live in production</dd>
          </div>
        </dl>

        <div className="jump hi">
          <a
            className="go"
            href="#topic-overview"
            onClick={(e) => scrollToTopic(e, 'overview')}
          >
            Start reading ↓
          </a>
          <a
            href="#topic-research"
            onClick={(e) => scrollToTopic(e, 'research')}
          >
            Research
          </a>
          <a
            href="#topic-structure"
            onClick={(e) => scrollToTopic(e, 'structure')}
          >
            Information architecture
          </a>
          <a href="#topic-visual" onClick={(e) => scrollToTopic(e, 'visual')}>
            Visual system
          </a>
          <a href="#topic-product" onClick={(e) => scrollToTopic(e, 'product')}>
            Final product
          </a>
        </div>
      </header>

      {/* 01. OVERVIEW */}
      <section className="band scroll-mt-16" id="topic-overview">
        <h2>The short version</h2>
        <div className="tldr rv">
          <div>
            <b>The problem</b>
            <p>
              Teams wanted to use AI at work, but leaders had no way to see
              where company data went when people used public chatbots.
              Braided&apos;s first version gave teams a safer place to work, but
              people kept going back to ChatGPT. Answers were hard to read, the
              sidebar crowded the screen, and nobody could tell what was shared
              or what anything cost.
            </p>
          </div>
          <div>
            <b>What we did</b>
            <p>
              We rebuilt the interface around one idea: it should feel as
              familiar as the chat tools people already use, and add the things
              a team needs. Work lives in projects and topics. The answer gets
              most of the screen. Model choice, smart tools and files sit next
              to the question, sharing has clear roles, and usage has its own
              dashboard. One rounded visual system covers desktop and phone, in
              light and dark.
            </p>
          </div>
          <div>
            <b>The result</b>
            <p>
              The new interface went to production in October 2025, and we kept
              improving it in regular releases after that. The Figma file now
              holds about 170 screens across desktop and mobile in both themes,
              organised into named sections.
            </p>
          </div>
        </div>
      </section>

      {/* 02. CONTEXT */}
      <section className="band scroll-mt-16" id="topic-context">
        <h2>Why Braided exists</h2>
        <p>
          Braided was started by a team at M&amp;S Consulting with a clear
          mission: make enterprise-grade AI usable, shareable and secure. Teams
          wanted AI, but nobody wanted company data spread across personal
          chatbot accounts. The product&apos;s promise is simple: the leading
          models and tools in one governed workspace, with security, oversight
          and support handled for you, so teams don&apos;t have to choose
          between being productive and being safe.
        </p>
        <p>
          That promise only works if people actually choose Braided over the
          tool already open in their browser. That set the brief for the design.
        </p>
        <div className="cards">
          <div className="card rv">
            <b>The bar is the tool people already use</b>
            <p>
              People spend their working day in consumer chat apps. Anything
              that reads or types worse gets abandoned, however secure it is.
            </p>
            <i>
              So the layout, shortcuts and reading experience had to be at least
              as good as ChatGPT&apos;s.
            </i>
          </div>
          <div className="card rv">
            <b>Teams don&apos;t work alone</b>
            <p>
              Most AI tools are built for one person at a time. Business work
              happens in teams, around clients and projects, with prompts worth
              reusing.
            </p>
            <i>
              So the product is organised around shared projects, not a private
              chat list.
            </i>
          </div>
          <div className="card rv">
            <b>Leaders need visibility</b>
            <p>
              Whoever pays for AI needs to see who is using which model and what
              it costs, without reading anyone&apos;s conversations.
            </p>
            <i>
              So usage became a first-class screen, separate from the chat.
            </i>
          </div>
          <div className="card rv">
            <b>Models change monthly</b>
            <p>
              New models arrive and old ones are retired every few weeks. The
              interface can&apos;t depend on any one of them.
            </p>
            <i>
              So model choice is one compact control that can grow or shrink.
            </i>
          </div>
        </div>
        <div className="quote rv">
          “The design and UX is everything here.”
          <p>
            An executive sponsor, comparing an early Braided answer with the
            same answer in ChatGPT.
          </p>
        </div>
      </section>

      {/* 03. KICKOFF */}
      <section className="band scroll-mt-16" id="topic-kickoff">
        <h2>Starting with the team</h2>
        <p>
          The first conversations were with the company&apos;s leadership, the
          PM, the other designer and the developers. Before redrawing anything,
          we agreed on who we were designing for, what had to be true on day
          one, and what would limit us.
        </p>
        <ol className="steps rv">
          <li>
            <i>1</i>
            <div>
              <b>Who it&apos;s for</b>
              <span>
                Everyday business users first: consultants, analysts, people in
                legal and finance. Not AI enthusiasts. Admins and leaders
                second, for sharing, access and cost.
              </span>
            </div>
          </li>
          <li>
            <i>2</i>
            <div>
              <b>What has to be true first</b>
              <span>
                Asking and reading must feel at least as good as in ChatGPT.
                Projects and sharing must be obvious. Usage must be visible
                without nagging people in the middle of their work.
              </span>
            </div>
          </li>
          <li>
            <i>3</i>
            <div>
              <b>What limits us</b>
              <span>
                A web app that has to work on laptops and phones, with no native
                app. Enterprise security rules about data, access and retention.
                A model list that changes every month. And five developers
                shipping in regular releases, so new screens had to reuse
                existing patterns.
              </span>
            </div>
          </li>
        </ol>

        <div className="sub">
          <h3>Five principles we kept coming back to</h3>
          <div className="cards">
            <div className="card rv">
              <b>Familiar first</b>
              <p>
                History on the left, the question at the bottom, the model at
                the top. People shouldn&apos;t have to learn a new chat app to
                use a safer one.
              </p>
            </div>
            <div className="card rv">
              <b>Reading is the job</b>
              <p>
                People spend more time reading answers than writing questions.
                Type, spacing and line length are decided for the answer first.
              </p>
            </div>
            <div className="card rv">
              <b>Work lives in projects</b>
              <p>
                Every conversation belongs to a project, so it can be found,
                shared and counted later.
              </p>
            </div>
            <div className="card rv">
              <b>Quiet until needed</b>
              <p>
                Copy, edit, hide, delete and feedback appear on hover or tap.
                The screen at rest shows only the conversation.
              </p>
            </div>
            <div className="card rv">
              <b>Show the cost in one place</b>
              <p>
                Token usage has its own dashboard and doesn&apos;t follow people
                around the chat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 04. RESEARCH */}
      <section className="band scroll-mt-16" id="topic-research">
        <h2>What we learned before designing</h2>
        <p>
          Research came from four places: an audit of the existing interface,
          feedback from the people already using Braided inside the company
          (often as short screen recordings), a close look at how the leading
          chat apps lay out the same tasks, and the engineering team&apos;s view
          of what the platform could and couldn&apos;t do.
        </p>

        <div className="sub">
          <h3>The audit</h3>
          <p>
            The first pass at the existing interface found five problems, and
            every one of them was about reading and writing, not about features.
          </p>
          <ol className="steps rv">
            <li>
              <i>1</i>
              <div>
                <b>The question area</b>
                <span>
                  Controls were crowded together, and hide, show and the user
                  icon sat where people didn&apos;t expect them.
                </span>
              </div>
            </li>
            <li>
              <i>2</i>
              <div>
                <b>The answer</b>
                <span>
                  Paragraphs and sub-points ran into each other, so long answers
                  looked like a wall of text.
                </span>
              </div>
            </li>
            <li>
              <i>3</i>
              <div>
                <b>Hierarchy</b>
                <span>
                  Headings, lists and body text looked almost the same, so the
                  key points didn&apos;t stand out.
                </span>
              </div>
            </li>
            <li>
              <i>4</i>
              <div>
                <b>Line length</b>
                <span>
                  On wide screens lines ran too long, and the eye lost its place
                  moving from the end of one line to the start of the next.
                </span>
              </div>
            </li>
            <li>
              <i>5</i>
              <div>
                <b>The input</b>
                <span>
                  The message box looked like a form field rather than the main
                  thing on the screen.
                </span>
              </div>
            </li>
          </ol>
        </div>

        <div className="sub">
          <h3>What users told us</h3>
          <div className="cards">
            <div className="card rv">
              <b>“I keep going back to ChatGPT”</b>
              <p>
                The same answer was easier to read in ChatGPT because of
                formatting alone.
              </p>
              <i>
                Answer typography, spacing and tables became the first design
                task.
              </i>
            </div>
            <div className="card rv">
              <b>The sidebar ate the screen</b>
              <p>
                On phones the left panel took too much vertical space, and its
                fonts ignored the phone&apos;s own settings.
              </p>
              <i>
                A compact, collapsible sidebar with projects that open and
                close.
              </i>
            </div>
            <div className="card rv">
              <b>“Which of my projects are shared?”</b>
              <p>
                People couldn&apos;t tell at a glance what was shared, or with
                whom, without opening the share menu.
              </p>
              <i>
                Share settings with clear roles, and shared state shown in the
                list.
              </i>
            </div>
            <div className="card rv">
              <b>Tables were cut off</b>
              <p>
                Wide answers were clipped, and the reading column felt narrower
                than in other chat apps.
              </p>
              <i>A wider answer column, and tables that fit.</i>
            </div>
          </div>
        </div>

        <div className="sub">
          <h3>A deliberate choice: ChatGPT as the baseline</h3>
          <p>
            We agreed to use ChatGPT as the baseline for the layout, and to
            agree on it with leadership before building, to avoid rework. That
            wasn&apos;t a lack of ambition. Jakob&apos;s Law says people spend
            most of their time in other products and expect yours to work the
            same way. Braided&apos;s difference is security, models and
            teamwork, not where the send button lives.
          </p>
          <p>
            So the familiar parts stay familiar: history on the left, the
            composer at the bottom centre, the model name at the top left, Enter
            to send and Shift+Enter for a new line, on desktop and on phones.
            Our design effort went into the parts no consumer app has: projects,
            sharing, smart tools and usage.
          </p>
        </div>
      </section>

      {/* 05. BRAINSTORMING */}
      <section className="band scroll-mt-16" id="topic-ideas">
        <h2>Brainstorming</h2>
        <p>
          We turned the research into &quot;How might we&quot; questions and
          grouped the ideas against each one with the PM and developers. The
          point was to see which ideas kept landing together.
        </p>
        <ul>
          <li>
            How might we make Braided as easy to read as the tool people already
            use?
          </li>
          <li>
            How might we keep a team&apos;s AI work together, around the client
            or project it belongs to?
          </li>
          <li>
            How might we add tools and files to a question without cluttering
            the screen?
          </li>
          <li>
            How might we show cost and access without slowing anyone down?
          </li>
        </ul>
        <figure className="rv">
          <div className="board" aria-label="Ideas grouped into four themes">
            <div className="y">
              <h4>Ask</h4>
              <ul>
                <li>Model picker</li>
                <li>Reasoning level</li>
                <li>Smart tools</li>
                <li>Web search</li>
                <li>Idea analysis</li>
                <li>File upload</li>
                <li>Voice</li>
              </ul>
            </div>
            <div>
              <h4>Organise</h4>
              <ul>
                <li>Projects</li>
                <li>Auto-named topics</li>
                <li>Search</li>
                <li>Rename</li>
                <li>Delete for me or everyone</li>
                <li>Hide all</li>
              </ul>
            </div>
            <div>
              <h4>Share</h4>
              <ul>
                <li>Project sharing</li>
                <li>View or edit roles</li>
                <li>Prompt sharing</li>
                <li>Copy link</li>
                <li>Shared indicator</li>
              </ul>
            </div>
            <div>
              <h4>Oversee</h4>
              <ul>
                <li>Token dashboard</li>
                <li>By project and topic</li>
                <li>Today and this week</li>
                <li>Feedback on answers</li>
                <li>FAQ</li>
              </ul>
            </div>
          </div>
          <figcaption>
            <b>Four themes.</b> Ask, Organise, Share and Oversee became the
            structure of the screen.
          </figcaption>
        </figure>
      </section>

      {/* 06. STRUCTURE */}
      <section className="band scroll-mt-16" id="topic-structure">
        <h2>Information architecture</h2>
        <p>
          The four themes map onto four parts of one screen. Ask lives in the
          composer, Organise in the sidebar, Share in each project&apos;s menu,
          and Oversee behind the profile menu. Nothing important is more than
          two clicks away, and the chat itself never has to share space with
          management screens.
        </p>
        <figure className="rv">
          <div className="ia" aria-label="Screen structure">
            <div className="cols">
              <div className="tree">
                <b>Sidebar · Organise</b>
                <span>Search</span>
                <span>Projects</span>
                <span className="l2">Digital Strategy</span>
                <span className="l3">Topics, named after the first answer</span>
                <span className="l2">Legal Case Review</span>
                <span>Profile and settings</span>
              </div>
              <div className="on">
                <b>Conversation</b>
                <span>
                  Header: model and reasoning level, View all or Hide all
                </span>
                <span>
                  Questions, with copy, edit, hide and delete on hover
                </span>
                <span>Answers, with copy, like, dislike and share</span>
                <span>Composer · Ask: attach, smart tools, send, voice</span>
              </div>
              <div>
                <b>Menus</b>
                <span>Project: New chat, Rename, Share, Delete</span>
                <span>
                  Smart tools: Braided agent, Web search, Idea analysis
                </span>
                <span>Profile: Token consumed, FAQ, Dark mode, Log out</span>
              </div>
            </div>
            <div className="flows">
              <div>
                <b>Share settings</b>Invite, roles, copy link
              </div>
              <div>
                <b>Usage</b>Projects, topics, today and this week
              </div>
              <div>
                <b>Voice</b>Talk to the assistant
              </div>
            </div>
          </div>
          <figcaption>
            <b>One screen, four jobs.</b> Management screens open as dialogs on
            top of the chat, so you never lose your place.
          </figcaption>
        </figure>

        <div className="sub">
          <h3>Why projects, and why topics name themselves</h3>
          <p>
            A flat list of chats works for one person. It falls apart for a team
            working across several clients. So every conversation belongs to a
            project, and a project holds topics. Projects can be shared and
            counted, and topics keep one thread of work together.
          </p>
          <p>
            Nobody wants to name a chat before they&apos;ve asked anything. So a
            new project opens with a default topic, and the topic&apos;s name is
            written after the first answer comes back, when there&apos;s enough
            context to name it well. Projects open and close like an accordion,
            so the sidebar stays short even with a dozen projects.
          </p>
          <figure className="rv">
            <BraidedVideo
              id="projects"
              theme={theme}
              width={550}
              height={392}
              aspectRatio="550 / 392"
              ariaLabel="Opening a project menu and creating a new project"
            />
            <figcaption>
              <b>Projects.</b> The project menu, then a new project from the
              plus button.
            </figcaption>
          </figure>
        </div>

        <div className="sub">
          <h3>Search that knows what matters</h3>
          <p>
            Search ranks matches in project names first, then topic names, then
            the text of conversations, and highlights the matching words. People
            usually remember the project before they remember a phrase.
          </p>
          <figure className="rv">
            <BraidedVideo
              id="m_nav"
              theme={theme}
              width={550}
              height={640}
              ariaLabel="The sidebar on a phone: topic menu, delete topic, then search"
            />
            <figcaption>
              <b>The sidebar on a phone.</b> A topic&apos;s menu, the delete
              confirmation, then search.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 07. WIREFRAMES */}
      <section className="band scroll-mt-16" id="topic-wireframes">
        <h2>Wireframes</h2>
        <p>
          The wireframes settled the structure before any styling. On desktop we
          tested three ways of starting work: a large &quot;Create New
          Project&quot; button, search first, and search plus a quiet
          &quot;+&quot; next to Projects. The final design kept the last one. A
          big button asks people to organise before they&apos;ve done anything,
          and most of the time they just want to ask.
        </p>
        <figure className="rv">
          <BraidedPicture
            id="wire_desktop"
            theme={theme}
            width={1100}
            height={355}
            alt="Two desktop wireframes: one with a Create New Project button, one with search and a plus next to Projects"
          />
          <figcaption>
            <b>Two ways to start.</b> A big project button, and the quieter
            search plus &quot;+&quot; that we kept.
          </figcaption>
        </figure>

        <div className="sub">
          <h3>The first mobile pass</h3>
          <p>
            Early mobile screens put suggestion chips above the composer:
            &quot;Create visuals&quot;, &quot;Brainstorm&quot;, &quot;Latest
            news&quot;. They come from consumer apps and didn&apos;t fit this
            audience. People arrive with a task of their own, the chips ran off
            the edge of the screen, and they pushed the composer up. In the
            final design the home screen is a greeting, the logo and the
            composer. Tools moved into the composer itself, where they apply to
            the question being written.
          </p>
          <figure className="rv">
            <BraidedPicture
              id="wire_mobile"
              theme={theme}
              width={1100}
              height={585}
              alt="Two mobile wireframes and two early dark mobile screens with suggestion chips"
            />
            <figcaption>
              <b>Mobile wireframes and the first dark screens.</b> The
              suggestion chips didn&apos;t survive.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 08. VISUAL DESIGN */}
      <section className="band scroll-mt-16" id="topic-visual">
        <h2>Visual design</h2>
        <p>
          Answers are long, and people read them for hours. So the interface
          gets out of the way. Neutral surfaces, one brand colour used
          sparingly, and a single shape language across every control.
        </p>

        <div className="sub">
          <h3>Colour: neutral, with one warm accent</h3>
          <div className="sw rv">
            <div>
              <i style={{ background: '#111114' }} />
              <p>
                <b>Ink 950</b>#111114 · dark sidebar
              </p>
            </div>
            <div>
              <i style={{ background: '#161618' }} />
              <p>
                <b>Ink 900</b>#161618 · dark canvas
              </p>
            </div>
            <div>
              <i style={{ background: '#282828' }} />
              <p>
                <b>Ink 800</b>#282828 · dark menus, bubbles
              </p>
            </div>
            <div>
              <i style={{ background: '#f8f7f6' }} />
              <p>
                <b>Paper</b>#F8F7F6 · light canvas
              </p>
            </div>
            <div>
              <i style={{ background: '#ff7300' }} />
              <p>
                <b>Braided orange</b>#FF7300 · logo only
              </p>
            </div>
            <div>
              <i style={{ background: '#ac6932' }} />
              <p>
                <b>Copper</b>#AC6932 · active tools, usage
              </p>
            </div>
            <div>
              <i style={{ background: '#0d99ff' }} />
              <p>
                <b>Action blue</b>#0D99FF · Invite, light mode
              </p>
            </div>
            <div>
              <i style={{ background: '#ffffff' }} />
              <p>
                <b>White</b>#FFFFFF · light panels
              </p>
            </div>
          </div>
          <p>
            The brand orange is loud, and it stays in the logo. Inside the
            product, a muted copper marks state: a smart tool that&apos;s
            switched on, the used part of the token ring, a link in the usage
            list. A brighter colour across the interface would compete with the
            answer, which is the thing people came to read.
          </p>
          <p>
            Dark mode isn&apos;t light mode inverted. Shadows barely show on
            dark backgrounds, so depth comes from lightness instead. The sidebar
            is the darkest layer, the canvas is one step lighter, and menus and
            message bubbles are lighter again, so whatever is closer to you is
            brighter. Light mode does the reverse with a warm paper canvas and
            white panels, which is easier on the eyes than pure white for long
            reading.
          </p>
        </div>

        <div className="sub">
          <h3>Type: the system font, tuned for reading</h3>
          <div className="ty rv">
            <div>
              <div className="a">How can I assist you today?</div>
              <p>
                <b style={{ color: 'var(--b-ink)' }}>SF Pro Display</b>, 24 px,
                for the greeting and screen titles.
              </p>
            </div>
            <div>
              <div className="b">
                Fintech is increasingly using AI not just for simple automation
                but for more advanced decision-making.
              </div>
              <p>
                <b style={{ color: 'var(--b-ink)' }}>SF Pro Text</b>, 13 to 16
                px, for answers, the sidebar and controls.
              </p>
            </div>
          </div>
          <p>
            Leadership asked for SF Pro in the sidebar and the chat. It&apos;s
            the system font on Apple devices, which makes a web app feel at home
            there, and it&apos;s very readable at small sizes. Almost the whole
            interface uses six sizes between 11 and 16 px. Answers get extra
            line height and paragraph spacing, headings get weight rather than
            size, and the reading column has a maximum width, so lines
            don&apos;t stretch across a wide monitor.
          </p>
          <p className="small mute">
            The samples above use your browser&apos;s fallback font when SF Pro
            isn&apos;t installed.
          </p>
        </div>

        <div className="sub">
          <h3>Shape and icons: one rounded system</h3>
          <div className="shape rv">
            <div>
              <i className="p" />
              <b>Pill</b>Buttons, inputs, chips
            </div>
            <div>
              <i className="c" />
              <b>20 px</b>Cards, menus, dialogs, composer
            </div>
            <div>
              <i className="s" />
              <b>12 px</b>Small items, file icons
            </div>
          </div>
          <p>
            A late audit of the Figma file found more than ten different corner
            radii and three icon styles mixed on the same screens. We settled on
            three radii and one rule: anything you press or type into is a pill,
            anything that holds content is rounded at 20 px, and small items use
            12 px. The same rule applies on desktop and phone, in both themes.
            Icons come from one outline set with rounded line ends, and every
            icon sits centred in its button.
          </p>
          <figure className="rv">
            <BraidedPicture
              id="model"
              theme={theme}
              width={1100}
              height={461}
              alt="The model picker open over the sidebar"
            />
            <figcaption>
              <b>The model picker.</b> Pill rows inside a 20 px menu. In dark
              mode each model also offers a reasoning level.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 09. TESTING */}
      <section className="band scroll-mt-16" id="topic-testing">
        <h2>Testing and feedback</h2>
        <p>
          Braided&apos;s first users were the company&apos;s own staff, which
          made feedback quick and honest. Every flow went through the same loop:
          a clickable prototype reviewed with leadership before anyone built it,
          a staging build that internal users tried for real, and production
          only after that. Feedback came in the team channel, often as short
          screen recordings, and each piece turned into a ticket.
        </p>

        <div className="sub">
          <h3>Testing on real phones</h3>
          <p>
            Browser simulators kept telling us the mobile layout was fine while
            users on iPhones said it wasn&apos;t. Long-press menus, hover
            states, the keyboard pushing the page around, and the main text
            field losing focus only show up on a real device. So we pushed for
            testing on a physical iPhone, and several fixes followed: extra
            bottom padding so the composer clears the home indicator, the
            keyboard no longer hiding the answer, and Shift+Enter for multi-line
            messages on mobile.
          </p>
        </div>

        <div className="sub">
          <h3>Four welcome screens</h3>
          <p>
            The welcome screen is the first thing a new client sees. We tried
            four backgrounds around the same content: the logo, one line and one
            button. Keeping the content fixed meant the comparison was only about
            tone, from playful leaves to soft shapes to the logo&apos;s own
            chevrons.
          </p>
          <figure className="rv">
            <BraidedPicture
              id="welcome"
              theme={theme}
              width={1100}
              height={726}
              alt="Four welcome screen backgrounds: leaves, soft shapes, chevrons on cream and chevrons on white"
            />
            <figcaption>
              <b>Same content, four tones.</b> Only the background changes.
            </figcaption>
          </figure>
        </div>

        <div className="sub">
          <h3>Smart tools or a tools menu</h3>
          <p>
            We also tested a different composer: a &quot;Tools&quot; menu with
            Create image and Web search, and separate buttons for the agent,
            voice and avatar. Image generation needs its own settings and costs
            real money per image, so it needed an explicit step rather than a
            hidden switch. The version we kept groups the everyday tools under
            Smart tools and shows what&apos;s switched on as chips next to the
            question.
          </p>
          <figure className="rv">
            <BraidedPicture
              id="tools_new"
              theme={theme}
              width={1100}
              height={1452}
              alt="An alternative composer with a Tools menu offering Create image and Web search"
            />
            <figcaption>
              <b>The alternative.</b> A Tools menu with image creation, and the
              chip it adds to the question.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 10. ITERATION */}
      <section className="band scroll-mt-16" id="topic-iteration">
        <h2>Iteration</h2>
        <p>
          Most changes after the first release came from watching people use the
          product every day. They had one theme: put each thing in the one place
          people expect it.
        </p>
        <ol className="steps rv">
          <li>
            <i>1</i>
            <div>
              <b>Token counts left the chat</b>
              <span>
                A token count in the chat added noise to every answer and meant
                little to most people. It moved to a usage dashboard, by
                project, by topic, today and this week, where the people who
                need it can find it.
              </span>
            </div>
          </li>
          <li>
            <i>2</i>
            <div>
              <b>Delete got two meanings</b>
              <span>
                In a shared project, &quot;delete&quot; could mean &quot;remove
                it from my list&quot; or &quot;remove it for everyone&quot;, and
                an early build once did the second when the owner meant the
                first. The dialog now asks, and explains each option in a
                sentence.
              </span>
            </div>
          </li>
          <li>
            <i>3</i>
            <div>
              <b>Settings grew into a dialog</b>
              <span>
                The small profile menu filled up with token usage, FAQ, prompt
                info and dark mode. It became a settings dialog where each row
                has a one-line explanation.
              </span>
            </div>
          </li>
          <li>
            <i>4</i>
            <div>
              <b>Allowed domains moved out of sharing</b>
              <span>
                Showing the list of allowed email domains inside every share
                dialog made sharing look like an admin task. The list left the
                interface, and access is now handled behind the scenes.
              </span>
            </div>
          </li>
          <li>
            <i>5</i>
            <div>
              <b>Answers got room</b>
              <span>
                The reading column widened, tables are no longer cut off, and
                &quot;Hide all&quot; collapses a long thread to just the
                questions.
              </span>
            </div>
          </li>
          <li>
            <i>6</i>
            <div>
              <b>Actions waited for hover</b>
              <span>
                Copy, share, edit and delete appear when you hover or tap a
                message, with a tooltip on each icon, so a long conversation
                isn&apos;t covered in buttons.
              </span>
            </div>
          </li>
        </ol>

        <figure className="rv">
          <BraidedPicture
            id="delete"
            theme={theme}
            width={1100}
            height={620}
            alt="Project menu with Delete highlighted, then the dialog offering Delete for me or Delete for everyone"
          />
          <figcaption>
            <b>Two kinds of delete.</b> In shared work, the dialog asks who the
            delete is for.
          </figcaption>
        </figure>

        <figure className="rv">
          <BraidedPicture
            id="settings"
            theme={theme}
            width={1100}
            height={1452}
            alt="The small profile menu above, and the settings dialog that replaced it below"
          />
          <figcaption>
            <b>From menu to dialog.</b> Each setting now says what it does.
          </figcaption>
        </figure>

        <figure className="rv">
          <BraidedPicture
            id="allowed"
            theme={theme}
            width={1100}
            height={1117}
            alt="Share settings with an Allowed Domains list of eight sample domains"
          />
          <figcaption>
            <b>Before: allowed domains in every share dialog.</b> Client domains
            are replaced with sample names.
          </figcaption>
        </figure>

        <figure className="rv">
          <BraidedPicture
            id="mobile_before_after"
            theme={theme}
            width={1100}
            height={620}
            alt="Early mobile home with suggestion chips next to the final mobile home"
          />
          <figcaption>
            <b>Mobile home, before and after.</b> Chips and a crowded header
            gave way to the greeting and the composer.
          </figcaption>
        </figure>
      </section>

      {/* 11. WORKING TOGETHER */}
      <section className="band scroll-mt-16" id="topic-team">
        <h2>Working together</h2>
        <p>
          Two designers, five developers and a PM, shipping in regular releases.
          A few habits kept design and code in step.
        </p>
        <div className="cards">
          <div className="card rv">
            <b>Two designers, one system</b>
            <p>
              We split the work and reviewed each other&apos;s screens. Desktop
              and mobile, light and dark, were designed together rather than
              ported afterwards.
            </p>
          </div>
          <div className="card rv">
            <b>Approval before build</b>
            <p>
              Big changes were walked through with leadership as prototypes and
              agreed in one meeting, so developers never built something that
              was about to change.
            </p>
          </div>
          <div className="card rv">
            <b>Design in the tracker</b>
            <p>
              UX work had its own epics and tickets, and every release came with
              notes written for users, not for engineers.
            </p>
          </div>
          <div className="card rv">
            <b>Daily standups</b>
            <p>
              Design questions came up in the daily standup, so edge cases were
              settled the same day instead of waiting for a review.
            </p>
          </div>
        </div>
      </section>

      {/* 12. FINAL PRODUCT */}
      <section className="band scroll-mt-16" id="topic-product">
        <h2>The final product</h2>
        <p>
          The main journeys, as they appear in the final Figma file. The videos
          follow your light or dark setting.
        </p>

        <div className="sub">
          <h3>Smart tools</h3>
          <p>
            Smart tools add abilities to a single question. Web search brings in
            current information. Idea analysis helps evaluate an idea, and first
            asks for the related task in ClickUp, the team&apos;s project
            tracker. Only the tool you pick is switched on; others join only if
            you add them yourself. Whatever is on appears as a chip next to the
            question, so you can always see what the answer will draw on.
          </p>
          <figure className="rv">
            <BraidedVideo
              id="smart"
              theme={theme}
              width={550}
              height={392}
              aspectRatio="550 / 392"
              ariaLabel="Opening smart tools, choosing Idea analysis and entering a task ID"
            />
            <figcaption>
              Smart tools, Idea analysis&apos;s task prompt, then both tools
              switched on.
            </figcaption>
          </figure>
          <figure className="rv">
            <BraidedVideo
              id="m_tools"
              theme={theme}
              width={550}
              height={640}
              ariaLabel="Smart tools on a phone"
            />
            <figcaption>
              The same tools on a phone, with web search as a switch.
            </figcaption>
          </figure>
        </div>

        <div className="sub">
          <h3>Files</h3>
          <p>
            Files attach to the question as chips that show the type and name,
            and images show as thumbnails. After sending, each file shows its
            progress while Braided reads it, so people know why the answer is
            taking a moment.
          </p>
          <figure className="rv">
            <BraidedVideo
              id="files"
              theme={theme}
              width={550}
              height={392}
              aspectRatio="550 / 392"
              ariaLabel="Attaching files, sending, and files being read"
            />
            <figcaption>
              Attach, send, then each file&apos;s progress while it&apos;s read.
            </figcaption>
          </figure>
          <figure className="rv">
            <BraidedPicture
              id="upload_m"
              theme={theme}
              width={1100}
              height={620}
              alt="Attached files on a phone, shown as a scrolling row of cards"
            />
            <figcaption>
              <b>Files on a phone.</b> The chips become a row of cards that
              scrolls sideways.
            </figcaption>
          </figure>
        </div>

        <div className="sub">
          <h3>Sharing</h3>
          <p>
            Sharing starts from the project, because that&apos;s the unit a team
            works on. Invite people by email, give each one View or Edit, and
            copy a link. On phones the same settings open as a sheet from the
            bottom, and a project can have up to five people, with a clear
            message when you reach the limit.
          </p>
          <figure className="rv">
            <BraidedVideo
              id="share"
              theme={theme}
              width={550}
              height={392}
              aspectRatio="550 / 392"
              ariaLabel="Sharing a project and changing a person's role"
            />
            <figcaption>
              Share from the project menu, invite, then change a role.
            </figcaption>
          </figure>
          <figure className="rv">
            <BraidedVideo
              id="m_share"
              theme={theme}
              width={550}
              height={640}
              ariaLabel="Sharing a project on a phone"
            />
            <figcaption>Sharing on a phone, as a sheet.</figcaption>
          </figure>
          <figure className="rv">
            <BraidedPicture
              id="prompt_share"
              theme={theme}
              width={1100}
              height={714}
              alt="Prompt sharing dialog showing the shared prompt and who it was shared with"
            />
            <figcaption>
              <b>Prompt sharing.</b> A good prompt can be shared on its own,
              with its author shown.
            </figcaption>
          </figure>
        </div>

        <div className="sub">
          <h3>Voice</h3>
          <p>
            Voice gets its own view with one large animated circle and only two
            controls: pause or resume, and close. People talking to an assistant
            often look at it from a distance, so its state has to read at a
            glance from the circle and one line of text, not from small labels.
          </p>
          <figure className="rv">
            <BraidedVideo
              id="voice"
              theme={theme}
              width={550}
              height={392}
              aspectRatio="550 / 392"
              ariaLabel="Starting a voice conversation, pausing it and the assistant preparing an answer"
            />
            <figcaption>
              Start, pause, resume, then &quot;Preparing answer…&quot;.
            </figcaption>
          </figure>
          <figure className="rv">
            <BraidedVideo
              id="m_voice"
              theme={theme}
              width={550}
              height={640}
              ariaLabel="Voice on a phone"
            />
            <figcaption>
              Voice on a phone, with the controls within thumb reach.
            </figcaption>
          </figure>
        </div>

        <div className="sub">
          <h3>Usage and settings</h3>
          <p>
            The usage dashboard answers two questions: how much have we used,
            and where did it go? A ring shows the share of the allowance used,
            with the total and its cost underneath. Today and this week sit side
            by side, and the project list shows which work is using the most.
          </p>
          <figure className="rv">
            <BraidedVideo
              id="tokens"
              theme={theme}
              width={550}
              height={392}
              aspectRatio="550 / 392"
              ariaLabel="Opening the profile menu and the token usage dashboard"
            />
            <figcaption>
              From the profile menu to the usage dashboard.
            </figcaption>
          </figure>
          <figure className="rv">
            <BraidedVideo
              id="m_tokens"
              theme={theme}
              width={550}
              height={640}
              ariaLabel="Settings and token usage on a phone"
            />
            <figcaption>
              Settings, usage, then every project&apos;s usage on a phone.
            </figcaption>
          </figure>
        </div>

        <div className="sub">
          <h3>Feedback and help</h3>
          <p>
            Thumbs up and thumbs down appear under each answer when you hover
            over it. They give the team a quality signal for each model without
            asking people to fill in a form. Help lives in an FAQ written in
            plain language, from the profile menu.
          </p>
          <figure className="rv">
            <BraidedVideo
              id="feedback"
              theme={theme}
              width={550}
              height={392}
              aspectRatio="550 / 392"
              ariaLabel="Liking an answer"
            />
            <figcaption>Hover an answer, then like it.</figcaption>
          </figure>
          <figure className="rv">
            <BraidedPicture
              id="faq"
              theme={theme}
              width={1100}
              height={714}
              alt="The FAQ page with the first question open"
            />
            <figcaption>
              <b>FAQ.</b> One question open at a time.
            </figcaption>
          </figure>
        </div>

        <div className="sub">
          <h3>On the phone</h3>
          <p>
            On a phone the conversation takes the whole screen and the sidebar
            slides in from the left. A long question can be expanded to full
            screen while you write it, and answers stream in as they&apos;re
            written.
          </p>
          <figure className="rv">
            <BraidedVideo
              id="m_chat"
              theme={theme}
              width={550}
              height={640}
              ariaLabel="Writing a long question on a phone and reading the answer"
            />
            <figcaption>
              A long question, the answer streaming in, then the finished
              answer.
            </figcaption>
          </figure>
          <figure className="rv">
            <BraidedPicture
              id="hideall"
              theme={theme}
              width={1100}
              height={620}
              alt="A conversation, and the same conversation with Hide all switched on, showing only the questions"
            />
            <figcaption>
              <b>Hide all.</b> Collapses a long thread to its questions.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 13. LAUNCH */}
      <section className="band scroll-mt-16" id="topic-launch">
        <h2>Launch</h2>
        <p>
          The redesigned interface went to production at the end of October
          2025, with light and dark mode, the new sidebar, hover actions, the
          new sign-in, projects, sharing, smart tools, file upload and the usage
          dashboard. After that, the product kept shipping in regular releases.
        </p>
        <div className="tl rv">
          <div>
            <b>October 2025</b>
            <span>New interface released to production</span>
          </div>
        </div>
        <div className="quote rv">
          “I love love love love love the new Braided UI.”
          <p>The same executive sponsor, the week the new interface launched.</p>
        </div>
      </section>

      {/* 14. LEARNINGS */}
      <section className="band scroll-mt-16" id="topic-learnings">
        <h2>What I learned</h2>
        <div className="sub rv" style={{ marginTop: 28 }}>
          <h3>Familiar beats clever for a daily tool</h3>
          <p>
            Using ChatGPT as the baseline felt unambitious at first. It turned
            out to be the reason people stayed. All the new thinking went where
            no other app could help us: projects, sharing and usage.
          </p>
        </div>
        <div className="sub rv" style={{ marginTop: 40 }}>
          <h3>Shared work needs clearer words</h3>
          <p>
            &quot;Delete&quot;, &quot;share&quot; and &quot;access&quot; mean
            different things when other people are involved. Saying who an
            action affects, in the dialog itself, prevents mistakes that are
            hard to undo.
          </p>
        </div>
        <div className="sub rv" style={{ marginTop: 40 }}>
          <h3>Cost belongs in one place</h3>
          <p>
            Moving tokens out of the chat and into a dashboard made the chat
            calmer and made usage easier to understand for the people who pay
            for it.
          </p>
        </div>
        <div className="sub rv" style={{ marginTop: 40 }}>
          <h3>Systems drift unless you check them</h3>
          <p>
            Over a year of releases, small one-off decisions added up to many
            corner radii, mixed icon styles and screens scattered across the
            file. Next time I&apos;d lock the radii and the icon set as
            components on day one, and audit the file after every release
            instead of once a year.
          </p>
        </div>
      </section>
    </article>
  );
};
