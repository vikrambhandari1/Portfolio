import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { motion } from 'motion/react';

export interface KeptHealthTopic {
  id: string;
  title: string;
}

export const KEPT_HEALTH_TOPICS: KeptHealthTopic[] = [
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

interface KeptHealthCaseStudyProps {
  theme: 'dark' | 'light';
}

const DOMAIN_PILLS = [
  { label: 'E-commerce', active: false },
  { label: 'Fashion', active: false },
  { label: "Women's Health", active: true },
  { label: 'Sports', active: false },
];

const VIDEOS = {
  hero: {
    light: '/assets/aistudio/hero_8022be00.mp4',
    dark: '/assets/aistudio/hero-dark_6e0c6c79.mp4',
    posterLight: '/assets/aistudio/hero_242c9999.webp',
    posterDark: '/assets/aistudio/hero-dark_ff3b91f1.webp',
  },
  tabs: {
    light: '/assets/aistudio/tabs_3c88899a.mp4',
    dark: '/assets/aistudio/tabs-dark_fb73493c.mp4',
    posterLight: '/assets/aistudio/tabs_242c9999.webp',
    posterDark: '/assets/aistudio/tabs-dark_ff3b91f1.webp',
  },
  questionnaire: {
    light: '/assets/aistudio/questionnaire_e5c11128.mp4',
    dark: '/assets/aistudio/questionnaire-dark_b4bfccc9.mp4',
    posterLight: '/assets/aistudio/questionnaire_66118028.webp',
    posterDark: '/assets/aistudio/questionnaire-dark_8a1cbf84.webp',
  },
  trackers: {
    light: '/assets/aistudio/trackers_46c2dd72.mp4',
    dark: '/assets/aistudio/trackers-dark_54c044f7.mp4',
    posterLight: '/assets/aistudio/trackers_34a91ef4.webp',
    posterDark: '/assets/aistudio/trackers-dark_362bc2f8.webp',
  },
  programs: {
    light: '/assets/aistudio/programs_d2bd3392.mp4',
    dark: '/assets/aistudio/programs-dark_799c3759.mp4',
    posterLight: '/assets/aistudio/programs_e6f4696a.webp',
    posterDark: '/assets/aistudio/programs-dark_8fc25619.webp',
  },
  onboarding: {
    light: '/assets/aistudio/onboarding_93241465.mp4',
    dark: '/assets/aistudio/onboarding-dark_6d7a1343.mp4',
    posterLight: '/assets/aistudio/onboarding_d29987b8.webp',
    posterDark: '/assets/aistudio/onboarding-dark_1580903e.webp',
  },
  hub: {
    light: '/assets/aistudio/hub_43c2045d.mp4',
    dark: '/assets/aistudio/hub-dark_24af9e69.mp4',
    posterLight: '/assets/aistudio/hub_242c9999.webp',
    posterDark: '/assets/aistudio/hub-dark_ff3b91f1.webp',
  },
  progress: {
    light: '/assets/aistudio/progress_e26b005b.mp4',
    dark: '/assets/aistudio/progress-dark_8adc0ca2.mp4',
    posterLight: '/assets/aistudio/progress_b7e4e4bb.webp',
    posterDark: '/assets/aistudio/progress-dark_72df0165.webp',
  },
  analysis: {
    light: '/assets/aistudio/analysis_c886ed07.mp4',
    dark: '/assets/aistudio/analysis-dark_1bfdd168.mp4',
    posterLight: '/assets/aistudio/analysis_0a5f0253.webp',
    posterDark: '/assets/aistudio/analysis-dark_620b658b.webp',
  },
  t_journey: {
    light: '/assets/aistudio/t_journey_96f38aed.mp4',
    dark: '/assets/aistudio/t_journey-dark_35f28e63.mp4',
    posterLight: '/assets/aistudio/t_journey_0b75f50d.webp',
    posterDark: '/assets/aistudio/t_journey-dark_ebbdaf75.webp',
  },
  t_routine: {
    light: '/assets/aistudio/t_routine_6816c619.mp4',
    dark: '/assets/aistudio/t_routine-dark_dd0b3c54.mp4',
    posterLight: '/assets/aistudio/t_routine_5a74538e.webp',
    posterDark: '/assets/aistudio/t_routine-dark_bee32d5f.webp',
  },
  t_goals: {
    light: '/assets/aistudio/t_goals_04f08e70.mp4',
    dark: '/assets/aistudio/t_goals-dark_bb6e0588.mp4',
    posterLight: '/assets/aistudio/t_goals_5a1aacb4.webp',
    posterDark: '/assets/aistudio/t_goals-dark_27179708.webp',
  },
  t_alerts: {
    light: '/assets/aistudio/t_alerts_2ae6b284.mp4',
    dark: '/assets/aistudio/t_alerts-dark_833bed34.mp4',
    posterLight: '/assets/aistudio/t_alerts_8a255d11.webp',
    posterDark: '/assets/aistudio/t_alerts-dark_7da92c06.webp',
  },
  t_programs: {
    light: '/assets/aistudio/t_programs_53340514.mp4',
    dark: '/assets/aistudio/t_programs-dark_e2f302d4.mp4',
    posterLight: '/assets/aistudio/t_programs_e6f4696a.webp',
    posterDark: '/assets/aistudio/t_programs-dark_8fc25619.webp',
  },
} as const;

type VideoKey = keyof typeof VIDEOS;

const IMAGES = {
  navOld: '/assets/aistudio/nav_old_3db1e07d.webp',
  navNew: '/assets/aistudio/nav_new_64a043ee.webp',
  pToneLight: '/assets/aistudio/p_tone_41266f26.webp',
  pToneDark: '/assets/aistudio/p_tone-dark_47d33394.webp',
  pPaywallLight: '/assets/aistudio/p_paywall_589e4a8d.webp',
  pPaywallDark: '/assets/aistudio/p_paywall-dark_c286251f.webp',
  pCareLight: '/assets/aistudio/p_care_f5cf309d.webp',
  pCareDark: '/assets/aistudio/p_care-dark_10441f91.webp',
  pSurveyLight: '/assets/aistudio/p_survey_7d57b096.webp',
  pSurveyDark: '/assets/aistudio/p_survey-dark_062c70b1.webp',
} as const;

type ArStyle = React.CSSProperties & { '--ar'?: string };

interface KeptVideoProps {
  id: VideoKey;
  theme: 'dark' | 'light';
  width: number;
  height: number;
  aspectRatio?: string;
  eager?: boolean;
  ariaLabel: string;
}

const KeptVideo: React.FC<KeptVideoProps> = ({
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
        data-kept-video={id}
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

export const KeptHealthCaseStudy: React.FC<KeptHealthCaseStudyProps> = ({
  theme,
}) => {
  const isDark = theme === 'dark';
  const rootRef = useRef<HTMLDivElement | null>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  const highlightText = isDark ? 'text-[#EDEDED]' : 'text-[#171717]';
  const mutedText = isDark ? 'text-[#9A9A9A]' : 'text-[#5A5A5A]';
  const subtleText = isDark ? 'text-[#666666]' : 'text-[#888888]';
  const borderClass = isDark ? 'border-white/[0.08]' : 'border-black/[0.08]';
  const cardSurface = isDark
    ? 'bg-white/[0.025] border border-white/[0.07]'
    : 'bg-[#FFFFFF]/85 border border-black/[0.07]';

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
          img.classList.remove('kept-img-loading');
          img.classList.add('kept-img-ready');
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
        img.classList.add('kept-img-loading');
        const onLoad = () => revealImage(img);
        const onError = () => {
          img.classList.remove('kept-img-loading');
          img.classList.add('kept-img-ready');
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
      container.querySelectorAll<HTMLVideoElement>('video[data-kept-video]')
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

  // Seamlessly swap loaded video sources when theme switches, preserving timestamp & playback state
  useEffect(() => {
    const container = rootRef.current;
    if (!container) return;

    const videos = Array.from(
      container.querySelectorAll<HTMLVideoElement>('video[data-kept-video]')
    );

    const isDarkTheme = themeRef.current === 'dark';

    videos.forEach((v) => {
      const key = v.dataset.keptVideo as VideoKey | undefined;
      if (!key || !VIDEOS[key]) return;
      const asset = VIDEOS[key];
      const nextSrc = isDarkTheme ? asset.dark : asset.light;
      v.poster = isDarkTheme ? asset.posterDark : asset.posterLight;
      v.dataset.src = nextSrc;

      const currentSrc = v.getAttribute('src');
      if (currentSrc && currentSrc !== nextSrc) {
        const savedTime = v.currentTime;
        const wasPlaying = !v.paused;
        v.setAttribute('src', nextSrc);
        v.load();
        v.addEventListener(
          'loadedmetadata',
          () => {
            try {
              v.currentTime = savedTime;
            } catch {
              // ignore seek error on unloaded stream
            }
            if (wasPlaying) {
              const p = v.play();
              if (p) p.catch(() => {});
            }
          },
          { once: true }
        );
      }
    });
  }, [theme]);

  const toneSrc = isDark ? IMAGES.pToneDark : IMAGES.pToneLight;
  const paywallSrc = isDark ? IMAGES.pPaywallDark : IMAGES.pPaywallLight;
  const careSrc = isDark ? IMAGES.pCareDark : IMAGES.pCareLight;
  const surveySrc = isDark ? IMAGES.pSurveyDark : IMAGES.pSurveyLight;

  return (
    <div ref={rootRef} className="kept-cs" data-theme={theme}>
      {/* =====================================================================
          PRESERVED TOP HEADER: Yellow K'ept Logo Card Only
      ===================================================================== */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`rounded-xl p-7 sm:p-9 text-center space-y-6 overflow-hidden ${cardSurface}`}
      >
        <div className="flex flex-col items-center justify-center space-y-4">
          <motion.div
            whileHover={{ scale: 1.04, rotate: -2 }}
            transition={{ type: 'spring', stiffness: 360, damping: 20 }}
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#FED839] flex items-center justify-center shadow-[0_12px_32px_rgba(254,216,57,0.28)] select-none"
          >
            <span className="font-serif text-[30px] sm:text-[34px] tracking-tight text-white font-normal leading-none">
              k&rsquo;ept
            </span>
          </motion.div>

          <div className="space-y-1">
            <h1
              className={`text-[20px] sm:text-[22px] font-serif font-medium ${highlightText}`}
            >
              K&rsquo;ept Health
            </h1>
            <p className={`text-[13px] ${mutedText}`}>
              Health, Powered by Women.
            </p>
          </div>

          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[12px] border ${borderClass} ${mutedText}`}
          >
            <span className={`font-medium ${highlightText}`}>My Role :</span>
            <span>Research, Interface Design</span>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
          {DOMAIN_PILLS.map((pill) =>
            pill.active ? (
              <span
                key={pill.label}
                className="px-4 py-2 rounded-md bg-[#FED839] text-[#171717] font-serif text-[13.5px] font-medium shadow-sm"
              >
                {pill.label}
              </span>
            ) : (
              <span
                key={pill.label}
                className={`px-3 py-1.5 text-[13px] font-serif line-through opacity-50 ${subtleText}`}
              >
                {pill.label}
              </span>
            )
          )}
        </div>
      </motion.div>

      {/* =====================================================================
          NEW INTRO, METADATA & HERO VIDEO (Below preserved yellow logo card)
      ===================================================================== */}
      <div className="k-hero-intro">
        <p>
          K&apos;ept Health is an iPhone app that helps women, and women of
          colour in particular, understand why their skin looks the way it does.
          It links sleep, stress, diet and products to what shows up on the
          skin, keeps a record of routines and progress, and connects people
          with board-certified dermatologists. I was one of two designers on the
          app, from the first conversations with the team to the App Store
          launch.
        </p>

        <dl className="meta">
          <div>
            <dt>My role</dt>
            <dd>UI/UX designer</dd>
          </div>
          <div>
            <dt>Team</dt>
            <dd>2 designers, 1 PM, 3 developers</dd>
          </div>
          <div>
            <dt>Timeline</dt>
            <dd>About 6 months</dd>
          </div>
          <div>
            <dt>Platform</dt>
            <dd>Mobile iOS 16.5 and later</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>Available in App Store</dd>
          </div>
        </dl>

        <figure>
          <KeptVideo
            id="hero"
            theme={theme}
            width={550}
            height={640}
            eager
            ariaLabel="Scrolling through the K'ept Health home screen"
          />
          <figcaption>
            Home, from the skin score down to the Skin Health Index.
          </figcaption>
        </figure>
      </div>

      {/* 1. OVERVIEW */}
      <section className="band" id="topic-overview">
        <h2>The short version</h2>
        <div className="tldr rv">
          <div>
            <b>The problem</b>
            <p>
              Skin problems are often driven by things that happen away from the
              mirror: poor sleep, stress, diet, the wrong products. Women with
              darker skin also face a care system whose teaching material barely
              shows their skin. Most skincare apps sell products or log
              routines, but don&apos;t help people work out the cause.
            </p>
          </div>
          <div>
            <b>What we did</b>
            <p>
              We designed one app around a single idea: start with why. An
              11-step skin and lifestyle questionnaire gives every other part of
              the app its context. Home turns that into a skin score and eight
              trackers. Care, Programs and Research connect people with
              dermatologists, live events and articles.
            </p>
          </div>
          <div>
            <b>The result</b>
            <p>
              K&apos;ept Health launched on the App Store in January 2024. The
              Figma file holds 84 screens across onboarding, the questionnaire,
              Home, Care, Programs, Research, notifications, skin analysis, the
              add forms and settings.
            </p>
          </div>
        </div>
      </section>

      {/* 2. CONTEXT */}
      <section className="band" id="topic-context">
        <h2>Why K&apos;ept exists</h2>
        <p>
          K&apos;ept&apos;s founder, Sheena Franklin, spent years as a
          healthcare lobbyist. She started the company after struggling to find
          good dermatology care for her own skin condition. That story set the
          brief: the app had to work for people the system tends to overlook,
          and it had to treat skin as part of whole-body health.
        </p>
        <p>The research backs up both halves of that brief.</p>
        <div className="cards">
          <div className="card rv">
            <b>Darker skin is missing from training</b>
            <p>
              Studies of dermatology textbooks found that only about 4% to 19%
              of photos showed disease on darker skin. In the American Academy
              of Dermatology&apos;s basic curriculum, it was about 16%.
            </p>
            <i>
              So the app had to show every skin tone and connect people with
              dermatologists who know skin of colour.
            </i>
          </div>
          <div className="card rv">
            <b>Skin reflects how you live</b>
            <p>
              Good sleepers&apos; skin barrier recovered about 30% better than
              poor sleepers&apos; in one clinical study. In another, acne got
              worse during exams, and the change tracked the students&apos;
              stress levels.
            </p>
            <i>
              So the questionnaire asks about water, diet, vitamins, sleep,
              exercise and stress, not only about skin type.
            </i>
          </div>
        </div>
        <p className="callout rv">
          <b>The ask</b>
          One place where a woman can understand what&apos;s affecting her skin,
          keep track of what she does about it, and reach a dermatologist who
          understands her skin, without starting from scratch every time.
        </p>
      </section>

      {/* 3. KICKOFF */}
      <section className="band" id="topic-kickoff">
        <h2>Starting with the team</h2>
        <p>
          The first conversations were with the founder, the PM, the other
          designer and the three developers. Before anyone drew a screen, we
          agreed on who the app was for, what it had to do on day one, and what
          would limit us.
        </p>
        <ol className="steps rv">
          <li>
            <i>1</i>
            <div>
              <b>Who it&apos;s for</b>
              <span>
                Women, with women of colour as the people we design for first.
                If the app works for them, it works for everyone else too. The
                reverse isn&apos;t true.
              </span>
            </div>
          </li>
          <li>
            <i>2</i>
            <div>
              <b>What it has to do first</b>
              <span>
                Help people understand their skin, track what they do about it,
                and connect with experts. Everything else could wait for later
                versions.
              </span>
            </div>
          </li>
          <li>
            <i>3</i>
            <div>
              <b>What limits us</b>
              <span>
                iPhone only. Health information that has to be handled with
                care, with a HIPAA notice and a consent step at sign-up. A paid
                membership that has to follow App Store rules. And three
                developers, which meant reusing a few patterns everywhere rather
                than designing every screen from scratch.
              </span>
            </div>
          </li>
        </ol>
        <div className="sub">
          <h3>Three principles we kept coming back to</h3>
          <div className="cards">
            <div className="card rv">
              <b>Start with why</b>
              <p>
                Ask about the causes before showing results. Every later screen
                can then explain itself in terms of what the person told us.
              </p>
            </div>
            <div className="card rv">
              <b>Show every skin</b>
              <p>
                Real skin textures, a full range of tones and photography of
                women of colour. People trust what they can see themselves in.
              </p>
            </div>
            <div className="card rv">
              <b>Tracking should feel like care</b>
              <p>
                Each tracker opens with one sentence on why it matters. People
                keep logging when they know what the log is for.
              </p>
            </div>
            <div className="card rv">
              <b>Experts need context</b>
              <p>
                A dermatologist, a live event or office hours should start with
                what the person already shared, not with a blank form.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. RESEARCH */}
      <section className="band" id="topic-research">
        <h2>What we learned before designing</h2>
        <p>
          Research came from three places: the founder&apos;s own experience and
          the conversations she&apos;d had with women in her community,
          published dermatology research, and a look at how existing skincare
          and telehealth apps handle onboarding, tracking and subscriptions.
        </p>
        <div className="cards">
          <div className="card rv">
            <b>People don&apos;t know their triggers</b>
            <p>
              Breakouts, redness and dryness get blamed on products, when sleep,
              stress or diet may play a bigger part.
            </p>
            <i>Lead with a lifestyle questionnaire, one topic per screen.</i>
          </div>
          <div className="card rv">
            <b>Representation builds trust</b>
            <p>
              If someone never sees skin like hers in the app, she has little
              reason to trust its advice.
            </p>
            <i>
              Use real skin textures and a full range of tones from the first
              screens.
            </i>
          </div>
          <div className="card rv">
            <b>Logs die without a reason</b>
            <p>
              Routine and product logs are easy to start and easy to abandon
              when nothing comes back from them.
            </p>
            <i>Tie every tracker to a goal, a score or an expiry date.</i>
          </div>
          <div className="card rv">
            <b>Visits start from zero</b>
            <p>
              Patients repeat their history to each new provider, and experts
              spend their time collecting it.
            </p>
            <i>
              Reuse the questionnaire answers in Care and the expert events.
            </i>
          </div>
        </div>
        <div className="sub">
          <h3>A careful choice: the Fitzpatrick scale</h3>
          <p>
            The questionnaire asks for skin tone using the Fitzpatrick scale,
            because it&apos;s the vocabulary dermatologists share. But we knew
            its limits. It was created in the 1970s to dose UV treatment for
            psoriasis, and it was built around white skin. Types V and VI were
            added later. Researchers have found that self-reported types give
            people with darker skin a narrow range of options that doesn&apos;t
            capture how varied their skin is.
          </p>
          <p>
            So we kept the scale but changed how it&apos;s presented. Each type
            shows a photo of real skin texture instead of a flat colour chip,
            and the description uses plain words about burning and tanning. The
            answer is also carried into the Care form, so nobody is asked twice.
          </p>
          <figure className="rv">
            <div className="frame">
              <img
                src={toneSrc}
                width={1100}
                height={1200}
                alt="Fitzpatrick skin tone question next to the Care form that reuses the chosen tone"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
            <figcaption>
              <b>Asked once, used again.</b> The tone picked in the
              questionnaire comes back in the Care form.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 5. BRAINSTORMING */}
      <section className="band" id="topic-ideas">
        <h2>Brainstorming</h2>
        <p>
          We turned the research into &ldquo;How might we&rdquo; questions and
          generated ideas against each one as a team. The useful part wasn&apos;t
          any single idea. It was seeing which ideas kept landing together.
        </p>
        <ul>
          <li>How might we help someone see what&apos;s behind a flare-up?</li>
          <li>
            How might we make a dermatologist visit start with context, not a
            blank form?
          </li>
          <li>How might we make daily tracking feel worth doing?</li>
          <li>
            How might we make sure every woman sees her own skin in the app?
          </li>
        </ul>
        <figure className="rv">
          <div className="board" aria-label="Ideas grouped into four themes">
            <div className="y">
              <h4>Understand</h4>
              <ul>
                <li>Lifestyle questionnaire</li>
                <li>Skin score</li>
                <li>Photo skin analysis</li>
                <li>Key concerns</li>
                <li>Triggers over time</li>
              </ul>
            </div>
            <div>
              <h4>Track</h4>
              <ul>
                <li>Skincare goals</li>
                <li>Routine, morning to monthly</li>
                <li>Products and expiry</li>
                <li>Prescriptions</li>
                <li>Progress photos</li>
                <li>Allergies</li>
                <li>Treatments</li>
              </ul>
            </div>
            <div>
              <h4>Connect</h4>
              <ul>
                <li>Concierge dermatology care</li>
                <li>Office hours with experts</li>
                <li>Live speaker events</li>
                <li>Reminders and alerts</li>
              </ul>
            </div>
            <div>
              <h4>Learn</h4>
              <ul>
                <li>Skin Health Index articles</li>
                <li>Routines 101</li>
                <li>Meditations</li>
                <li>Advocacy and research</li>
              </ul>
            </div>
          </div>
          <figcaption>
            <b>Four themes.</b> The ideas grouped into Understand, Track,
            Connect and Learn. Those themes became the app&apos;s structure.
          </figcaption>
        </figure>
      </section>

      {/* 6. STRUCTURE */}
      <section className="band" id="topic-structure">
        <h2>Information architecture</h2>
        <p>
          Four themes and more than a dozen features had to fit into an iPhone
          tab bar. Apple&apos;s guidance is to use the fewest tabs that still
          let people get around, and it warns that a tab simply called
          &ldquo;Home&rdquo; tends to be too broad. On iPhone, three to five
          tabs is the usual range.
        </p>
        <p>
          An earlier tab bar is still in the file, on the screen people see
          after finishing the questionnaire. It had Home, Profile, Visit,
          Consult and Notifications. Visit and Consult split one job, getting
          care, into two tabs named after mechanics rather than needs. And the
          learning content had no home at all.
        </p>
        <figure className="rv">
          <div className="frame nav-compare">
            <img
              src={IMAGES.navOld}
              width={1560}
              height={332}
              alt="Earlier tab bar: Home, Profile, Visit, Consult, Notifications"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <p
              className="small mute caption-note"
              style={{ textAlign: 'center', margin: '8px 0 14px' }}
            >
              Before: Home · Profile · Visit · Consult · Notifications
            </p>
            <img
              src={IMAGES.navNew}
              width={1560}
              height={304}
              alt="Final tab bar: Home, Programs, Care, Research, Notifications"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <p
              className="small mute caption-note"
              style={{ textAlign: 'center', margin: '8px 0 0' }}
            >
              After: Home · Programs · Care · Research · Notifications
            </p>
          </div>
          <figcaption>
            <b>One tab per need.</b> Visit and Consult merged into Care, and
            learning got Programs and Research.
          </figcaption>
        </figure>
        <p>
          To stop Home from becoming a junk drawer, we gave it one job: your
          skin. It shows the latest analysis, then a single &ldquo;Manage Your
          Journey&rdquo; menu that opens all eight trackers. Settings sit behind
          a gear icon on Home, because people rarely need them.
        </p>
        <figure className="rv">
          <div className="ia" aria-label="App structure">
            <div className="tabs">
              <div className="home">
                <b>Home</b>
                <span>Skin score</span>
                <span>
                  Manage Your Journey: goals, allergies, routine, skin images,
                  prescriptions, products, treatments, questionnaire
                </span>
                <span>Skin Health Index</span>
                <span>Settings</span>
              </div>
              <div>
                <b>Programs</b>
                <span>Meditations</span>
                <span>Speaker series</span>
                <span>Office hours</span>
              </div>
              <div>
                <b>Care</b>
                <span>Concierge care form</span>
                <span>Practitioner network</span>
              </div>
              <div>
                <b>Research</b>
                <span>Advocacy</span>
                <span>Articles</span>
              </div>
              <div>
                <b>Notifications</b>
                <span>Messages</span>
                <span>Updates</span>
              </div>
            </div>
            <div className="flows">
              <div>
                <b>Questionnaire</b>11 steps, at sign-up and again from Home
              </div>
              <div>
                <b>Skin analysis</b>Intro, capture, scan, results
              </div>
              <div>
                <b>Add forms</b>One pattern for every tracker
              </div>
            </div>
          </div>
          <figcaption>
            <b>Five tabs, three flows.</b> The flows open from many places but
            always look and work the same way.
          </figcaption>
        </figure>
        <figure className="rv">
          <KeptVideo
            id="tabs"
            theme={theme}
            width={550}
            height={640}
            ariaLabel="Switching between the five tabs"
          />
          <figcaption>
            The five tabs. Each one keeps the same header and spacing.
          </figcaption>
        </figure>
      </section>

      {/* 7. WIREFRAMES */}
      <section className="band" id="topic-wireframes">
        <h2>Wireframes</h2>
        <p>
          The wireframes settled the structure of each screen before we thought
          about style. Three layouts did most of the work: a questionnaire step,
          the Home feed and a tracker. Every tracker uses the same template: a
          header with a back arrow, one serif sentence on why the screen matters,
          a rule, the content, and one primary button at the bottom.
        </p>
        <figure className="rv">
          <div className="wf" aria-label="Three low-fidelity wireframes">
            <div>
              <svg
                viewBox="0 0 150 300"
                fill="none"
                stroke="#b9b9b6"
                strokeWidth="1.2"
              >
                <rect
                  x=".6"
                  y=".6"
                  width="148.8"
                  height="298.8"
                  rx="18"
                  fill="#fff"
                />
                <path d="M14 22h18M120 22h16" />
                <circle cx="24" cy="42" r="8" fill="#e6e6e3" stroke="none" />
                <rect
                  x="14"
                  y="58"
                  width="100"
                  height="10"
                  rx="2"
                  fill="#d9d9d6"
                  stroke="none"
                />
                <rect
                  x="14"
                  y="72"
                  width="80"
                  height="10"
                  rx="2"
                  fill="#d9d9d6"
                  stroke="none"
                />
                <rect
                  x="14"
                  y="86"
                  width="60"
                  height="10"
                  rx="2"
                  fill="#d9d9d6"
                  stroke="none"
                />
                <path d="M14 106h122" stroke="#888" />
                <rect x="14" y="116" width="122" height="104" rx="6" />
                <path d="M22 136h70M22 162h70M22 188h70M22 212h60" />
                <circle cx="126" cy="136" r="4" />
                <circle cx="126" cy="162" r="4" />
                <circle cx="126" cy="188" r="4" fill="#888" stroke="none" />
                <path
                  d="M22 149h106M22 175h106M22 201h106"
                  stroke="#e2e2df"
                />
                <text x="120" y="240" fontSize="7" fill="#999" stroke="none">
                  3 of 11
                </text>
                <rect
                  x="14"
                  y="245"
                  width="122"
                  height="4"
                  rx="2"
                  fill="#e2e2df"
                  stroke="none"
                />
                <rect
                  x="14"
                  y="245"
                  width="34"
                  height="4"
                  rx="2"
                  fill="#888"
                  stroke="none"
                />
                <rect
                  x="14"
                  y="262"
                  width="122"
                  height="18"
                  rx="9"
                  fill="#555"
                  stroke="none"
                />
              </svg>
              <p>Questionnaire step</p>
            </div>
            <div>
              <svg
                viewBox="0 0 150 300"
                fill="none"
                stroke="#b9b9b6"
                strokeWidth="1.2"
              >
                <rect
                  x=".6"
                  y=".6"
                  width="148.8"
                  height="298.8"
                  rx="18"
                  fill="#fff"
                />
                <rect
                  x=".6"
                  y=".6"
                  width="148.8"
                  height="84"
                  rx="18"
                  fill="#e6e6e3"
                  stroke="none"
                />
                <rect
                  x="14"
                  y="30"
                  width="70"
                  height="12"
                  rx="2"
                  fill="#cfcfcc"
                  stroke="none"
                />
                <rect
                  x="14"
                  y="48"
                  width="90"
                  height="5"
                  rx="2"
                  fill="#cfcfcc"
                  stroke="none"
                />
                <rect x="10" y="94" width="130" height="70" rx="8" />
                <rect
                  x="18"
                  y="102"
                  width="70"
                  height="7"
                  rx="2"
                  fill="#d9d9d6"
                  stroke="none"
                />
                <circle cx="28" cy="126" r="9" />
                <circle cx="28" cy="150" r="7" />
                <circle cx="50" cy="150" r="7" />
                <circle cx="72" cy="150" r="7" />
                <rect
                  x="20"
                  y="172"
                  width="110"
                  height="14"
                  rx="7"
                  fill="#555"
                  stroke="none"
                />
                <rect
                  x="14"
                  y="196"
                  width="80"
                  height="8"
                  rx="2"
                  fill="#d9d9d6"
                  stroke="none"
                />
                <rect x="14" y="210" width="122" height="16" rx="4" />
                <rect
                  x="14"
                  y="236"
                  width="90"
                  height="40"
                  rx="8"
                  fill="#ededea"
                  stroke="none"
                />
                <rect
                  x="108"
                  y="236"
                  width="40"
                  height="40"
                  rx="8"
                  fill="#ededea"
                  stroke="none"
                />
                <path d="M1 282h148" />
                <circle cx="20" cy="290" r="3" />
                <circle cx="48" cy="290" r="3" />
                <circle cx="75" cy="290" r="3" />
                <circle cx="102" cy="290" r="3" />
                <circle cx="130" cy="290" r="3" />
              </svg>
              <p>Home feed</p>
            </div>
            <div>
              <svg
                viewBox="0 0 150 300"
                fill="none"
                stroke="#b9b9b6"
                strokeWidth="1.2"
              >
                <rect
                  x=".6"
                  y=".6"
                  width="148.8"
                  height="298.8"
                  rx="18"
                  fill="#fff"
                />
                <rect
                  x=".6"
                  y=".6"
                  width="148.8"
                  height="44"
                  rx="18"
                  fill="#f1f1ef"
                  stroke="none"
                />
                <path d="M12 30h10M16 26l-4 4 4 4" />
                <rect
                  x="46"
                  y="26"
                  width="58"
                  height="8"
                  rx="2"
                  fill="#d9d9d6"
                  stroke="none"
                />
                <rect
                  x="14"
                  y="56"
                  width="110"
                  height="9"
                  rx="2"
                  fill="#d9d9d6"
                  stroke="none"
                />
                <rect
                  x="14"
                  y="69"
                  width="90"
                  height="9"
                  rx="2"
                  fill="#d9d9d6"
                  stroke="none"
                />
                <path d="M14 90h122" stroke="#888" />
                <path d="M14 108h50" />
                <path d="M84 108h50" stroke="#e2e2df" />
                <path d="M14 114h61" stroke="#888" strokeWidth="2" />
                <rect x="14" y="126" width="122" height="40" rx="6" />
                <circle cx="32" cy="146" r="9" />
                <path d="M48 140h60M48 150h40" />
                <rect x="14" y="174" width="122" height="40" rx="6" />
                <circle cx="32" cy="194" r="9" />
                <path d="M48 188h60M48 198h40" />
                <rect
                  x="14"
                  y="250"
                  width="122"
                  height="18"
                  rx="9"
                  fill="#555"
                  stroke="none"
                />
                <path d="M1 282h148" />
                <circle cx="20" cy="290" r="3" />
                <circle cx="48" cy="290" r="3" />
                <circle cx="75" cy="290" r="3" />
                <circle cx="102" cy="290" r="3" />
                <circle cx="130" cy="290" r="3" />
              </svg>
              <p>Tracker template</p>
            </div>
          </div>
          <figcaption>
            <b>Three layouts, used everywhere.</b> Redrawn for this case study
            from the shipped screens.
          </figcaption>
        </figure>
        <div className="sub">
          <h3>Why one topic per question screen</h3>
          <p>
            The questionnaire is the longest thing we ask anyone to do, and it
            comes right after sign-up. Nielsen Norman Group recommends
            step-by-step wizards for new users and one-off processes, with each
            step clearly labelled. So each topic gets its own screen, the step
            count (&ldquo;3 of 11&rdquo;) sits above the button, and the button
            names what&apos;s coming next: &ldquo;Next: Skin Tone&rdquo;,
            &ldquo;Next: Water Intake&rdquo;, &ldquo;Next: Diet&rdquo;. People
            always know how far they&apos;ve come and what they&apos;ll be asked
            next.
          </p>
          <figure className="rv">
            <KeptVideo
              id="questionnaire"
              theme={theme}
              width={550}
              height={640}
              ariaLabel="Moving through the eleven questionnaire steps"
            />
            <figcaption>
              All eleven steps, from commitment to health concerns.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 8. VISUAL DESIGN */}
      <section className="band" id="topic-visual">
        <h2>Visual design</h2>
        <p>
          The brand had a yellow logo and a voice that was warm but grown-up.
          The product is about skin, so the interface had one job: let the skin
          and the photography carry the colour.
        </p>
        <div className="sub">
          <h3>Colour: neutral on purpose</h3>
          <p>
            The interface uses a grey scale from Gray 50 (#FAFAFA) to Gray 900
            (#191919), plus one accent, Honey 300 (#F2D25C). A bright brand
            colour across the UI would compete with the skin swatches and
            photos, and could change how a tone looks next to it. Greys
            don&apos;t.
          </p>
          <div className="sw rv">
            <div>
              <i style={{ background: '#191919' }} />
              <p>
                <b>Gray 900</b>#191919 · text, buttons
              </p>
            </div>
            <div>
              <i style={{ background: '#424242' }} />
              <p>
                <b>Gray 600</b>#424242 · body copy
              </p>
            </div>
            <div>
              <i style={{ background: '#787878' }} />
              <p>
                <b>Gray 400</b>#787878 · inactive tabs
              </p>
            </div>
            <div>
              <i style={{ background: '#fafafa' }} />
              <p>
                <b>Gray 50</b>#FAFAFA · headers, cards
              </p>
            </div>
            <div>
              <i style={{ background: '#f2d25c' }} />
              <p>
                <b>Honey 300</b>#F2D25C · active tab, scores
              </p>
            </div>
            <div>
              <i style={{ background: '#c0d3ec' }} />
              <p>
                <b>Hydration</b>key concern
              </p>
            </div>
            <div>
              <i style={{ background: '#e1a9a7' }} />
              <p>
                <b>Redness</b>key concern
              </p>
            </div>
            <div>
              <i style={{ background: '#aecabf' }} />
              <p>
                <b>Texture</b>key concern
              </p>
            </div>
          </div>
          <p>
            Honey has a contrast ratio of only 1.36:1 against white, so
            it&apos;s never used for text on white. It marks state instead: the
            dot under the active tab, the underline on the selected segment, and
            the fill behind a score, where dark text on honey reaches 12.9:1.
            Every primary action is a black pill with white text, at 17.6:1.
            Black was chosen over a coloured button because the photos change
            from screen to screen and a coloured button would clash with some of
            them. Black works with all of them.
          </p>
          <p>
            The three key concerns (hydration, redness and texture) each have
            their own soft colour, so they can be told apart at a glance. Each
            one always has a text label too, so colour is never the only way to
            tell them apart.
          </p>
        </div>
        <div className="sub">
          <h3>Type: an editorial voice, a readable body</h3>
          <div className="ty rv">
            <div>
              <div className="a">Keep track of your skin&apos;s progress.</div>
              <p>
                <b style={{ color: 'var(--k-ink)' }}>Roslindale Display</b> for
                headlines and the lead sentence on each screen.
              </p>
            </div>
            <div>
              <div className="b">
                Select the shade closest to your skin when not tanned.
              </div>
              <p>
                <b style={{ color: 'var(--k-ink)' }}>Avenir</b> for labels,
                answers and body copy, at 14 to 18 px.
              </p>
            </div>
          </div>
          <p>
            Roslindale gives the large headings the feel of a beauty magazine,
            warm and confident, which suits a product that sits between skincare
            and health. Avenir does the everyday work. Its open, geometric
            letters stay clear at small sizes, which matters for answer options,
            product names and dates. Avenir is also built into iOS, so the body
            text costs nothing extra to load.
          </p>
          <p className="small mute caption-note">
            The samples above use your browser&apos;s fallback fonts when
            Roslindale and Avenir aren&apos;t installed.
          </p>
        </div>
      </section>

      {/* 9. TESTING */}
      <section className="band" id="topic-testing">
        <h2>Testing competing versions</h2>
        <p>
          Where the team disagreed, or where we simply didn&apos;t know, we
          designed more than one version and compared them. That meant clickable
          prototypes shown to people from our audience, plus side-by-side
          reviews with the founder and PM. We agreed what &ldquo;better&rdquo;
          meant before looking: can people say what their score means, and do
          they know what to do next? These rounds were about understanding, so
          we compared what people said and did rather than collecting
          statistics.
        </p>
        <div className="sub">
          <h3>Four ways to show a skin score</h3>
          <p>
            The skin health tracker went through four versions, and all four are
            still in the file. A showed the score over time. B added results by
            date. C led with the latest results card: overall score, then
            hydration, redness and texture. D added a skin health matrix that
            compares six concerns at once.
          </p>
          <figure className="rv">
            <KeptVideo
              id="trackers"
              theme={theme}
              width={550}
              height={690}
              aspectRatio="550/690"
              ariaLabel="The four versions of the skin health tracker"
            />
            <figcaption>
              <b>Versions A to D.</b> Each one answers &ldquo;how is my skin
              doing?&rdquo; in a different way.
            </figcaption>
          </figure>
          <p>
            Seeing them side by side made the trade-off clear. A trend line
            shows direction but not cause. A matrix shows which concern needs
            attention. The skin analysis results screen we shipped leads with
            the overall score, then the matrix, then the key concerns, which is
            the order those questions come up in.
          </p>
        </div>
        <div className="sub">
          <h3>Two paywalls</h3>
          <p>
            The membership is $5.99 a month and renews automatically. Version A
            was short: what you get, and one button. Version B added the full
            subscription terms and links to the privacy policy and terms of use
            under the button. App Review expects the title, length and price of
            an auto-renewing subscription to be clearly shown, along with
            working links to the privacy policy and terms of use. The longer
            version is the one that meets that bar, and stating the cost plainly
            also fits a health product that asks for trust.
          </p>
          <figure className="rv">
            <div className="frame">
              <img
                src={paywallSrc}
                width={1100}
                height={1200}
                alt="Short paywall next to a paywall with full subscription terms"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
            <figcaption>
              <b>Short versus complete.</b> The same offer, with and without the
              renewal terms and legal links.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 10. ITERATION */}
      <section className="band" id="topic-iteration">
        <h2>Iteration</h2>
        <p>
          Most of the changes after the first round were about one thing:
          putting what someone had already told us to use.
        </p>
        <ol className="steps rv">
          <li>
            <i>1</i>
            <div>
              <b>Experts get context first</b>
              <span>
                Office hours and speaker events now ask people who haven&apos;t
                done the questionnaire to take it first, so the expert gets the
                context.
              </span>
            </div>
          </li>
          <li>
            <i>2</i>
            <div>
              <b>Care has two starting points</b>
              <span>
                If you&apos;ve done the questionnaire, the Care form already
                knows your skin tone. If you haven&apos;t, it asks for it right
                there.
              </span>
            </div>
          </li>
          <li>
            <i>3</i>
            <div>
              <b>Answers can change</b>
              <span>
                Questionnaire responses are saved by date, and each section of a
                summary has its own edit button. Habits change, so you can
                update one answer without retaking all eleven steps.
              </span>
            </div>
          </li>
          <li>
            <i>4</i>
            <div>
              <b>Expiry dates prompt action</b>
              <span>
                Products got Current and Expired tabs, and the expired list was
                revised in a later round. A lock-screen alert tells you when
                something in your routine has expired.
              </span>
            </div>
          </li>
        </ol>
        <figure className="rv">
          <KeptVideo
            id="programs"
            theme={theme}
            width={550}
            height={640}
            ariaLabel="Office hours asking for the questionnaire before joining"
          />
          <figcaption>
            <b>Context before the conversation.</b> Joining office hours asks
            for the questionnaire first.
          </figcaption>
        </figure>
        <figure className="rv">
          <div className="frame">
            <img
              src={careSrc}
              width={1100}
              height={1200}
              alt="Care form with and without questionnaire answers"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
          <figcaption>
            <b>Two starting points.</b> The Care form asks for skin tone only
            when it doesn&apos;t already know it.
          </figcaption>
        </figure>
        <figure className="rv">
          <div className="frame">
            <img
              src={surveySrc}
              width={1100}
              height={1200}
              alt="Questionnaire responses list closed and open"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
          <figcaption>
            <b>Answers by date.</b> Earlier questionnaires stay available to
            compare and update.
          </figcaption>
        </figure>
      </section>

      {/* 11. WORKING TOGETHER */}
      <section className="band" id="topic-team">
        <h2>Working together</h2>
        <p>
          With two designers, one PM and three developers, the team was small
          enough that most decisions happened in conversation. A few habits kept
          it that way.
        </p>
        <div className="cards">
          <div className="card rv">
            <b>Two designers, one system</b>
            <p>
              We split the app by area and reviewed each other&apos;s screens.
              Shared parts like the header, the tab bar, the black button, the
              cards and the add-form layout were built once and reused.
            </p>
          </div>
          <div className="card rv">
            <b>Reviews with the founder and PM</b>
            <p>
              Each flow was reviewed as a clickable prototype, so feedback was
              about using it, not about a static picture.
            </p>
          </div>
          <div className="card rv">
            <b>Developers in early</b>
            <p>
              Developers saw flows before they were final. Patterns that were
              costly to build were simplified, and new screens reused existing
              parts.
            </p>
          </div>
          <div className="card rv">
            <b>Options side by side</b>
            <p>
              When we weren&apos;t sure, the versions sat next to each other in
              the file, like the four trackers and the two paywalls. Decisions
              were made between real options.
            </p>
          </div>
        </div>
      </section>

      {/* 12. FINAL PRODUCT */}
      <section className="band" id="topic-product">
        <h2>The final product</h2>
        <p>Here are the main journeys as they appear in the final Figma file.</p>

        <div className="sub">
          <h3>Getting started</h3>
          <p>
            The welcome screen opens on a portrait of a woman of colour.
            That&apos;s the representation principle, shown before a single
            word. Sign-up asks only for the basics, then offers the
            questionnaire. People who skip it can take it later from Home.
          </p>
          <figure className="rv">
            <KeptVideo
              id="onboarding"
              theme={theme}
              width={550}
              height={640}
              ariaLabel="Welcome, sign-up and the questionnaire prompt"
            />
            <figcaption>
              Welcome, two sign-up steps, then the invitation to the
              questionnaire.
            </figcaption>
          </figure>
        </div>

        <div className="sub">
          <h3>Home and the trackers</h3>
          <p>
            &ldquo;Manage Your Journey&rdquo; keeps eight trackers one tap from
            Home without turning them into tabs. Goals connect the other
            trackers: each goal lists the prescriptions, products, treatments
            and skin images that go with it.
          </p>
          <figure className="rv">
            <KeptVideo
              id="hub"
              theme={theme}
              width={550}
              height={640}
              ariaLabel="Opening Manage Your Journey and a skincare goal"
            />
            <figcaption>
              From Home to a skincare goal and its second tab.
            </figcaption>
          </figure>
          <figure className="rv">
            <KeptVideo
              id="progress"
              theme={theme}
              width={550}
              height={640}
              ariaLabel="Skin progress photos by month"
            />
            <figcaption>
              Progress photos, grouped by month, with a start-to-end scrubber
              for each.
            </figcaption>
          </figure>
        </div>

        <div className="sub">
          <h3>Skin analysis</h3>
          <p>
            The photo guide comes before the camera: a clean face, hair back,
            good light, no smiling. Good results depend on good photos, so the
            guidance comes first.
          </p>
          <figure className="rv">
            <KeptVideo
              id="analysis"
              theme={theme}
              width={550}
              height={640}
              ariaLabel="Skin analysis from photo guide to results"
            />
            <figcaption>Photo guide, capture, scan and results.</figcaption>
          </figure>
        </div>

        <div className="sub">
          <h3>More flows</h3>
          <figure className="rv">
            <KeptVideo
              id="t_journey"
              theme={theme}
              width={550}
              height={640}
              ariaLabel="Manage Your Journey opening the skin health tracker, allergies and prescriptions"
            />
            <figcaption>
              <b>Manage Your Journey.</b> The skin health tracker, allergies,
              then current and past prescriptions.
            </figcaption>
          </figure>
          <figure className="rv">
            <KeptVideo
              id="t_routine"
              theme={theme}
              width={550}
              height={640}
              ariaLabel="Scrolling the skincare routine and opening a product"
            />
            <figcaption>
              <b>Skincare routine.</b> Morning to monthly, then one
              product&rsquo;s details.
            </figcaption>
          </figure>
          <figure className="rv">
            <KeptVideo
              id="t_goals"
              theme={theme}
              width={550}
              height={640}
              ariaLabel="Adding a goal and a skin image from the goal page"
            />
            <figcaption>
              <b>Goals and skin images.</b> From a goal, adding a new goal and
              then a new skin image.
            </figcaption>
          </figure>
          <figure className="rv">
            <KeptVideo
              id="t_alerts"
              theme={theme}
              width={550}
              height={640}
              ariaLabel="Lock-screen alert, notifications and settings"
            />
            <figcaption>
              <b>Alerts and settings.</b> An expiry alert on the lock screen,
              then notifications and settings.
            </figcaption>
          </figure>
          <figure className="rv">
            <KeptVideo
              id="t_programs"
              theme={theme}
              width={550}
              height={640}
              ariaLabel="Speaker series event and the Care tab"
            />
            <figcaption>
              <b>Speaker series and Care.</b> An event from the speaker series,
              then the Care tab.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 13. LAUNCH */}
      <section className="band" id="topic-launch">
        <h2>Launch</h2>
        <p>
          K&apos;ept Health launched on the App Store in January 2024, in the
          Medical category, for iPhone. The app is free, and the membership
          unlocks unlimited skin analysis scans and tracking.
        </p>
        <div className="tl rv">
          <div>
            <b>January 2024</b>
            <span>Launched on the App Store</span>
          </div>
        </div>
      </section>

      {/* 14. LEARNINGS */}
      <section className="band" id="topic-learnings">
        <h2>What I learned</h2>
        <div className="lessons">
          <div className="sub rv" style={{ marginTop: 28 }}>
            <h3>Inclusion is a design input, not a theme</h3>
            <p>
              Designing for women of colour first changed real decisions: the
              photos, the tone swatches, which dermatologists people are
              connected with. It wasn&apos;t a layer added at the end.
            </p>
          </div>
          <div className="sub rv" style={{ marginTop: 40 }}>
            <h3>Ask once, use everywhere</h3>
            <p>
              The questionnaire is only worth its length if its answers come
              back later. Reusing them in Care, events and the summary made the
              effort pay off for users.
            </p>
          </div>
          <div className="sub rv" style={{ marginTop: 40 }}>
            <h3>Keep competing versions visible</h3>
            <p>
              Leaving the four trackers and two paywalls side by side in the
              file kept discussions about what each version helps people
              understand, rather than about taste.
            </p>
          </div>
          <div className="sub rv" style={{ marginTop: 40 }}>
            <h3>Systems need upkeep too</h3>
            <p>
              When I audited the Figma file later, I found screens drawn at five
              different widths, three different status bars, and prototype links
              that had lost their destinations. None of that reached users, but
              it slows down every handoff. Next time I&apos;d lock a single
              frame size and make the tab bar and status bar components from the
              first day.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
