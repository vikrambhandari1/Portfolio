import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  Home,
  UserCircle2,
  Stethoscope,
  MessageCircle,
  Bell,
  Play,
  Plus,
  Copy,
  Sparkles,
} from 'lucide-react';

export interface KeptHealthTopic {
  id: string;
  title: string;
}

export const KEPT_HEALTH_TOPICS: KeptHealthTopic[] = [
  { id: 'overview', title: 'Overview' },
  { id: 'problem-solution', title: 'Problem & Solution' },
  { id: 'the-website', title: 'The Website' },
  { id: 'research-work', title: 'Research Work' },
  { id: 'design-system', title: 'Design System' },
  { id: 'ui-design', title: 'User Interface (UI) Design' },
  { id: 'mobile-screens', title: '50+ Mobile Screens' },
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

const WEBSITE_ACCORDION_ITEMS = [
  {
    id: 'focus',
    title: "Focus On Women's Health",
    body: "Dedicated exclusively to the biological, hormonal, and environmental factors that shape women's everyday health and skin wellness across life stages.",
  },
  {
    id: 'dermatology',
    title: 'Dermatology For Precision Care',
    body: 'Combining clinical dermatology expertise with AI-assisted skin health monitoring to deliver culturally competent, personalized treatment plans.',
  },
  {
    id: 'transparency',
    title: 'Data Transparency & Trust',
    body: 'We believe everyday health data is the most compelling component in healthcare—giving women ownership and clear visibility into their longitudinal health metrics.',
  },
  {
    id: 'services',
    title: 'The Right Services & Products',
    body: 'Connecting members with vetted telehealth practitioners, evidence-based guidance, and tailored skincare regimens without appointment friction.',
  },
];

const RESEARCH_PILLARS = [
  {
    title: 'Surveys & Questionnaires:',
    description:
      'To gather broader user feedback on website satisfaction, preferred functionalities in a mobile app.',
  },
  {
    title: 'Competitor Analysis:',
    description:
      "Evaluate existing women's health apps to understand their strengths, weaknesses, unique features and opportunities for differentiation and improvement.",
  },
  {
    title: 'Website Analytics:',
    description:
      'Review website traffic data to understand user demographics, content engagement, and areas with high drop-off rates.',
  },
];

const COLOR_SWATCHES = [
  {
    name: 'Primary',
    hex: '#FED839',
    bg: '#FED839',
    textDark: true,
    border: false,
  },
  {
    name: 'Secondary',
    hex: '#000000',
    bg: '#000000',
    textDark: false,
    border: true,
  },
  {
    name: 'Grey',
    hex: '#FAFAFA',
    bg: '#FAFAFA',
    textDark: true,
    border: true,
  },
];

const TYPOGRAPHY_SCALE = [
  { label: 'Headline 1', spec: 'H1 60', sizeClass: 'text-[28px] sm:text-[34px] font-serif leading-tight' },
  { label: 'Headline 2', spec: 'H2 30', sizeClass: 'text-[20px] sm:text-[23px] font-serif leading-snug' },
  { label: 'Headline 3', spec: 'H3 18', sizeClass: 'text-[16px] font-serif leading-snug' },
  { label: 'Headline 4', spec: 'H4 18', sizeClass: 'text-[15px] font-sans font-medium leading-snug' },
  { label: 'Paragraph', spec: 'P 14', sizeClass: 'text-[13px] font-sans leading-relaxed' },
];

const UI_PILLARS = [
  'Clear and simple navigation',
  'Health tracking tools',
  'Content library',
  'Reminder and notification',
  'Feedback and support',
];

const SKIN_MATRIX_METRICS = [
  { label: 'Skin Biome', score: 75, color: '#FED839' },
  { label: 'Wrinkles', score: 80, color: '#60A5FA' },
  { label: 'Texture', score: 98, color: '#6EE7B7' },
  { label: 'Hydration', score: 80, color: '#93C5FD' },
  { label: 'Dark Spots', score: 78, color: '#FCD34D' },
  { label: 'Redness', score: 80, color: '#FCA5A5' },
];

const SCREEN_FLOW_CARDS = [
  {
    tag: '01 · Personalized Home',
    title: 'Hello, Mariah.',
    subtitle: 'Your personalized skin, health, and wellness journey starts here.',
    detail: 'Displays instant access to Overall Skin Health Score (80) and daily care rituals.',
  },
  {
    tag: '02 · Evidence Library',
    title: 'Expert Advice.',
    subtitle: 'Research backed information to help you achieve your skin and health goals.',
    detail: 'Curated clinical articles and dermatologist-vetted wellness guides.',
  },
  {
    tag: '03 · Community Advocacy',
    title: 'Join Together.',
    subtitle: 'Everyone should have the best healthcare and skincare services.',
    detail: 'Community stories advocating for women’s health, safety, and inclusive care.',
  },
  {
    tag: '04 · Care Messaging',
    title: 'Notifications & Updates',
    subtitle: "Split view between K'ept Messages and clinical treatment plan updates.",
    detail: 'Direct "Read It Now" actions when a practitioner publishes a new treatment plan.',
  },
  {
    tag: '05 · Biometric Capture',
    title: 'Guided Face Scan',
    subtitle: ' alignment oval for consistent lighting and multi-angle skin analysis.',
    detail: 'Guides users to capture a clear facial image for longitudinal skin tracking.',
  },
  {
    tag: '06 · Diagnostic Onboarding',
    title: 'What is your skin type?',
    subtitle: 'Interactive baseline questionnaire (Normal, Dry, Oily, Combination).',
    detail: 'Plain-language descriptions help users self-identify skin behavior accurately.',
  },
];

export const KeptHealthCaseStudy: React.FC<KeptHealthCaseStudyProps> = ({
  theme,
}) => {
  const isDark = theme === 'dark';
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [openAccordionId, setOpenAccordionId] = useState<string>('focus');
  const [activeNavTab, setActiveNavTab] = useState<number>(0);
  const [activeUnderlineTab, setActiveUnderlineTab] = useState<'tabs' | 'selected'>('selected');
  const [selectedSkinType, setSelectedSkinType] = useState<'normal' | 'dry' | 'oily'>('dry');

  const highlightText = isDark ? 'text-[#EDEDED]' : 'text-[#171717]';
  const mutedText = isDark ? 'text-[#9A9A9A]' : 'text-[#5A5A5A]';
  const subtleText = isDark ? 'text-[#666666]' : 'text-[#888888]';
  const dividerLineClass = isDark ? 'bg-white/[0.08]' : 'bg-black/[0.08]';
  const borderClass = isDark ? 'border-white/[0.08]' : 'border-black/[0.08]';
  const cardSurface = isDark
    ? 'bg-white/[0.025] border border-white/[0.07]'
    : 'bg-[#FFFFFF]/85 border border-black/[0.07]';

  const handleCopyHex = (hex: string) => {
    try {
      navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  const renderSectionHeader = (title: string) => (
    <div className="flex items-center gap-4 mb-5 overflow-hidden">
      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.6 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`text-[15px] font-semibold tracking-[-0.01em] shrink-0 ${highlightText}`}
      >
        {title}
      </motion.h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
        className={`h-px flex-1 origin-left ${dividerLineClass}`}
      />
    </div>
  );

  return (
    <div className="space-y-16">
      {/* =====================================================================
          1. OVERVIEW & BRAND LOCKUP
      ===================================================================== */}
      <section id="topic-overview" className="scroll-mt-16 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className={`rounded-xl p-7 sm:p-9 text-center space-y-6 overflow-hidden ${cardSurface}`}
        >
          {/* Signature K'ept Yellow Circle Badge */}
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
              <h1 className={`text-[20px] sm:text-[22px] font-serif font-medium ${highlightText}`}>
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

          {/* Domain Focus Strip (E-commerce | Fashion | Women's Health | Sports) */}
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

        {/* Project Metadata Bar */}
        <div
          className={`grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl text-[12.5px] ${cardSurface}`}
        >
          <div>
            <div className={`text-[11px] uppercase tracking-wider ${subtleText}`}>
              Client
            </div>
            <div className={`font-medium mt-0.5 ${highlightText}`}>
              K&rsquo;ept Health
            </div>
          </div>
          <div>
            <div className={`text-[11px] uppercase tracking-wider ${subtleText}`}>
              Role
            </div>
            <div className={`font-medium mt-0.5 ${highlightText}`}>
              Research &amp; UI Design
            </div>
          </div>
          <div>
            <div className={`text-[11px] uppercase tracking-wider ${subtleText}`}>
              Deliverables
            </div>
            <div className={`font-medium mt-0.5 ${highlightText}`}>
              50+ Mobile Screens &amp; Web
            </div>
          </div>
          <div>
            <div className={`text-[11px] uppercase tracking-wider ${subtleText}`}>
              Tools
            </div>
            <div className={`font-medium mt-0.5 ${highlightText}`}>
              Figma, Adobe Photoshop
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. PROBLEM STATEMENT & OUR SOLUTION
      ===================================================================== */}
      <section id="topic-problem-solution" className="scroll-mt-16 space-y-5">
        {renderSectionHeader('Problem & Solution')}

        <div className="space-y-4">
          {/* Problem Statement Row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className={`grid grid-cols-1 sm:grid-cols-12 rounded-xl overflow-hidden ${cardSurface}`}
          >
            <div
              className={`sm:col-span-4 p-6 flex flex-col justify-center ${
                isDark ? 'bg-white/[0.04]' : 'bg-[#EFEFEF]'
              }`}
            >
              <h3 className={`font-serif text-[18px] leading-[1.25] ${highlightText}`}>
                Problem
                <br />
                Statement
              </h3>
            </div>
            <div className="sm:col-span-8 p-6 flex items-center">
              <p className={`text-[13.5px] leading-[1.7] ${mutedText}`}>
                Our website, currently focused on women&rsquo;s health
                information. We have a strong user base but lacks the engagement
                and accessibility offered by a mobile app. So, we need to
                increase user engagement and personalize their journey.
              </p>
            </div>
          </motion.div>

          {/* Our Solution Row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className={`grid grid-cols-1 sm:grid-cols-12 rounded-xl overflow-hidden ${cardSurface}`}
          >
            <div className="sm:col-span-4 p-6 flex flex-col justify-center bg-[#FED839] text-[#171717]">
              <h3 className="font-serif text-[18px] leading-[1.25] font-medium">
                Our
                <br />
                Solution
              </h3>
            </div>
            <div className="sm:col-span-8 p-6 flex flex-col justify-center space-y-2.5">
              <p className={`text-[13.5px] leading-[1.65] ${mutedText}`}>
                By creating a mobile app, we aim to bridge this gap and empower
                women to take control of their health through
              </p>
              <ul className={`space-y-1.5 text-[13.5px] ${highlightText}`}>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FED839] shrink-0" />
                  <span>Improved accessibility</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FED839] shrink-0" />
                  <span>Enhanced functionality</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FED839] shrink-0" />
                  <span>Community building.</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          3. THE WEBSITE
      ===================================================================== */}
      <section id="topic-the-website" className="scroll-mt-16 space-y-5">
        {renderSectionHeader('The Website')}

        <p className={`text-[14px] leading-[1.65] ${mutedText}`}>
          Before translating the experience into a native mobile product, we
          aligned the mobile experience with K&rsquo;ept Health&rsquo;s existing
          web platform—preserving its editorial authority, mission-driven
          storytelling, and emphasis on everyday health data.
        </p>

        {/* Interactive Recreation + Original Behance Website Screens */}
        <div className={`rounded-xl p-5 sm:p-6 space-y-5 ${cardSurface}`}>
          <div className="flex items-center justify-between border-b pb-3 border-current/10">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-full bg-[#FED839] flex items-center justify-center text-[10px] font-serif text-white font-medium">
                k&rsquo;ept
              </div>
              <span className={`text-[10.5px] tracking-wider uppercase font-medium ${highlightText}`}>
                About K&rsquo;ept Health
              </span>
              <span className={`text-[10.5px] tracking-wider uppercase ${subtleText}`}>
                Our Platform
              </span>
            </div>
            <span className="px-2.5 py-1 rounded bg-[#141414] text-white text-[10px] tracking-wider uppercase">
              Contact Us
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
            <div className="sm:col-span-6 space-y-3">
              <h3
                className={`font-serif text-[17px] sm:text-[19px] leading-[1.25] tracking-tight ${highlightText}`}
              >
                WE&rsquo;RE CREATING NEW WAYS TO IMPROVE WOMEN&rsquo;S HEALTH IN
                EVERYDAY LIFE.
              </h3>
              <p className={`text-[12px] leading-[1.6] ${mutedText}`}>
                We believe everyday health data is the most compelling component
                in healthcare — because under rigorous study, it has proven to
                be a powerful lens into our health.
              </p>
            </div>

            <div className="sm:col-span-6 space-y-1.5">
              <div className={`text-[11.5px] font-semibold pb-1 ${highlightText}`}>
                What Makes Us Different
              </div>
              {WEBSITE_ACCORDION_ITEMS.map((item) => {
                const isOpen = openAccordionId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`border-b ${borderClass} last:border-b-0`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenAccordionId(isOpen ? '' : item.id)
                      }
                      className="w-full py-2 flex items-center justify-between text-left text-[12px] cursor-pointer group"
                    >
                      <span
                        className={`font-medium transition-colors ${
                          isOpen ? highlightText : mutedText
                        } group-hover:${highlightText}`}
                      >
                        {item.title}
                      </span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 ${subtleText} transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <p className={`pb-2.5 text-[11.5px] leading-[1.55] ${mutedText}`}>
                            {item.body}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* High-res Behance Website Showcase Crops */}
        <div className="space-y-4">
          <figure className={`rounded-xl overflow-hidden p-2.5 ${cardSurface}`}>
            <img
              src="/assets/kept-health/website-screen-1.jpg"
              alt="K'ept Health Website Platform Overview"
              className="w-full h-auto rounded-lg object-cover"
              loading="lazy"
              decoding="async"
            />
            <figcaption className={`pt-2.5 pb-1 px-1 text-[11.5px] italic text-center ${subtleText}`}>
              K&apos;ept Health web platform overview — product positioning &amp; clinical clarity
            </figcaption>
          </figure>
          <figure className={`rounded-xl overflow-hidden p-2.5 ${cardSurface}`}>
            <img
              src="/assets/kept-health/website-screen-2.jpg"
              alt="K'ept Health Website Hero — Health, Powered by Women"
              className="w-full h-auto rounded-lg object-cover"
              loading="lazy"
              decoding="async"
            />
            <figcaption className={`pt-2.5 pb-1 px-1 text-[11.5px] italic text-center ${subtleText}`}>
              Website hero showcase — &ldquo;Health, Powered by Women&rdquo;
            </figcaption>
          </figure>
        </div>
      </section>

      {/* =====================================================================
          4. RESEARCH WORK
      ===================================================================== */}
      <section id="topic-research-work" className="scroll-mt-16 space-y-5">
        {renderSectionHeader('Research Work')}

        <div className={`rounded-xl p-6 sm:p-7 relative overflow-hidden ${cardSurface}`}>
          <div className="flex items-stretch gap-4">
            {/* Yellow Marker Node + Flush Full-Height Vertical Dotted Path */}
            <div className="flex flex-col items-center pt-1 pb-1 shrink-0">
              <span className="w-5 h-5 rounded-full bg-[#FED839] shadow-[0_0_16px_rgba(254,216,57,0.45)] shrink-0" />
              <div className="flex-1 w-0 border-l-2 border-dashed border-[#FED839]/45" />
              <span className="w-3.5 h-3.5 rounded-full bg-[#FED839]/75 shrink-0" />
            </div>

            <div className="space-y-5 flex-1">
              <div>
                <h3 className={`font-serif text-[20px] leading-tight ${highlightText}`}>
                  Research Work
                </h3>
                <p className={`text-[12.5px] mt-1 ${subtleText}`}>
                  Three-pronged discovery phase to define mobile features and
                  personalization priorities
                </p>
              </div>

              <div className="space-y-4">
                {RESEARCH_PILLARS.map((pillar, index) => (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, x: 8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: index * 0.06 }}
                    className={`p-4 rounded-lg border ${borderClass} ${
                      isDark ? 'bg-white/[0.015]' : 'bg-black/[0.015]'
                    }`}
                  >
                    <h4 className={`font-serif text-[14.5px] font-medium ${highlightText}`}>
                      {pillar.title}
                    </h4>
                    <p className={`text-[13px] mt-1 leading-[1.6] ${mutedText}`}>
                      {pillar.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. DESIGN SYSTEM (TYPOGRAPHY, COLOR, BUTTONS, ICONS)
      ===================================================================== */}
      <section id="topic-design-system" className="scroll-mt-16 space-y-5">
        {renderSectionHeader('Design System')}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Typography Card */}
          <div className={`rounded-xl p-5 space-y-4 ${cardSurface}`}>
            <div className={`text-[11px] font-semibold uppercase tracking-wider pb-2 border-b ${borderClass} ${subtleText}`}>
              Typography
            </div>
            <div className="space-y-3.5">
              {TYPOGRAPHY_SCALE.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-3"
                >
                  <span className={`${item.sizeClass} ${highlightText}`}>
                    {item.label}
                  </span>
                  <span className={`text-[11.5px] font-mono shrink-0 ${subtleText}`}>
                    {item.spec}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Color Palette Card (Click to Copy Hex) */}
          <div className={`rounded-xl p-5 space-y-4 ${cardSurface}`}>
            <div className={`text-[11px] font-semibold uppercase tracking-wider pb-2 border-b ${borderClass} flex items-center justify-between ${subtleText}`}>
              <span>Color</span>
              <span className="text-[10px] font-normal">Click swatch to copy</span>
            </div>
            <div className="space-y-3">
              {COLOR_SWATCHES.map((swatch) => {
                const isCopied = copiedHex === swatch.hex;
                return (
                  <button
                    key={swatch.hex}
                    type="button"
                    onClick={() => handleCopyHex(swatch.hex)}
                    className={`w-full p-2.5 rounded-lg border ${borderClass} flex items-center justify-between gap-3 text-left transition-transform active:scale-[0.99] cursor-pointer group`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-10 h-10 rounded-md shrink-0 shadow-sm ${
                          swatch.border ? 'border border-white/20' : ''
                        }`}
                        style={{ backgroundColor: swatch.bg }}
                      />
                      <div>
                        <div className={`text-[13px] font-medium ${highlightText}`}>
                          {swatch.name}
                        </div>
                        <div className={`text-[12px] font-mono ${mutedText}`}>
                          {swatch.hex}
                        </div>
                      </div>
                    </div>
                    <span className={`text-[11px] px-2 py-0.5 rounded ${subtleText} group-hover:${highlightText}`}>
                      {isCopied ? (
                        <span className="inline-flex items-center gap-1 text-[#FED839]">
                          <Check className="w-3 h-3" /> Copied
                        </span>
                      ) : (
                        <Copy className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Buttons & Inputs Card */}
          <div className={`rounded-xl p-5 space-y-4 ${cardSurface}`}>
            <div className={`text-[11px] font-semibold uppercase tracking-wider pb-2 border-b ${borderClass} ${subtleText}`}>
              Buttons &amp; Input
            </div>
            <div className="space-y-4 pt-1">
              <button
                type="button"
                className="w-full py-2.5 rounded-full bg-[#141414] text-white text-[12.5px] font-medium border border-white/10 shadow-sm cursor-pointer hover:opacity-90 transition-opacity"
              >
                Button
              </button>

              <div>
                <button
                  type="button"
                  className={`px-5 py-1.5 rounded-full text-[12px] font-medium border ${
                    isDark
                      ? 'border-white/70 text-white hover:bg-white/10'
                      : 'border-black/80 text-black hover:bg-black/5'
                  } transition-colors cursor-pointer`}
                >
                  Update Now
                </button>
              </div>

              <div className="space-y-1.5">
                <label className={`block text-[11.5px] ${mutedText}`}>
                  Input
                </label>
                <input
                  type="text"
                  readOnly
                  placeholder="Input box"
                  className={`w-full px-3.5 py-2 rounded-lg text-[12.5px] border ${borderClass} bg-transparent ${highlightText} focus:outline-none`}
                />
              </div>
            </div>
          </div>

          {/* Icons & Navigation Controls Card */}
          <div className={`rounded-xl p-5 space-y-4 ${cardSurface}`}>
            <div className={`text-[11px] font-semibold uppercase tracking-wider pb-2 border-b ${borderClass} ${subtleText}`}>
              Icons &amp; Controls
            </div>

            {/* Interactive Bottom Tab Bar Preview */}
            <div className="grid grid-cols-5 gap-1 pt-1">
              {[
                { label: 'Home', icon: Home },
                { label: 'Programs', icon: UserCircle2 },
                { label: 'Care', icon: Stethoscope },
                { label: 'Research', icon: MessageCircle },
                { label: 'Alerts', icon: Bell },
              ].map((item, idx) => {
                const IconComponent = item.icon;
                const isActive = activeNavTab === idx;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setActiveNavTab(idx)}
                    className="flex flex-col items-center gap-1 py-1.5 rounded-lg cursor-pointer group"
                  >
                    <IconComponent
                      className={`w-4 h-4 transition-colors ${
                        isActive ? highlightText : subtleText
                      }`}
                    />
                    <span
                      className={`text-[9.5px] ${
                        isActive ? highlightText : subtleText
                      }`}
                    >
                      {item.label}
                    </span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-opacity ${
                        isActive ? 'bg-[#FED839] opacity-100' : 'opacity-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Back button + Underline Tabs */}
            <div className="space-y-3 pt-1">
              <div className={`inline-flex items-center gap-1 text-[12px] ${highlightText}`}>
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </div>

              <div className={`grid grid-cols-2 border-b ${borderClass} text-[11px] font-medium`}>
                <button
                  type="button"
                  onClick={() => setActiveUnderlineTab('tabs')}
                  className={`py-2 text-center border-b-2 transition-colors cursor-pointer ${
                    activeUnderlineTab === 'tabs'
                      ? `border-[#FED839] ${highlightText}`
                      : `border-transparent ${subtleText}`
                  }`}
                >
                  TABS
                </button>
                <button
                  type="button"
                  onClick={() => setActiveUnderlineTab('selected')}
                  className={`py-2 text-center border-b-2 transition-colors cursor-pointer ${
                    activeUnderlineTab === 'selected'
                      ? `border-[#FED839] ${highlightText}`
                      : `border-transparent ${subtleText}`
                  }`}
                >
                  SELECTED
                </button>
              </div>

              {/* Action FABs */}
              <div className="flex items-center gap-4 pt-1">
                <span
                  className={`w-10 h-10 rounded-full border ${borderClass} inline-flex items-center justify-center ${highlightText}`}
                >
                  <Play className="w-4 h-4 ml-0.5" />
                </span>
                <span className="w-8 h-8 rounded-full bg-[#141414] text-white border border-white/15 inline-flex items-center justify-center">
                  <Plus className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. USER INTERFACE (UI) DESIGN
      ===================================================================== */}
      <section id="topic-ui-design" className="scroll-mt-16 space-y-5">
        {renderSectionHeader('User Interface (UI) Design')}

        <div
          className={`rounded-xl p-6 sm:p-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center ${cardSurface}`}
        >
          {/* Onboarding Screen Preview ("Take a Deep Breath") */}
          <figure className="sm:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-[210px] rounded-2xl overflow-hidden border border-white/10 shadow-xl">
              <img
                src="/assets/kept-health/onboarding-screen.jpg"
                alt="K'ept Health Onboarding Screen — Take a Deep Breath"
                className="w-full h-auto object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className={`pt-2.5 text-[11.5px] italic text-center ${subtleText}`}>
              Onboarding entry screen — &ldquo;Take a Deep Breath&rdquo;
            </figcaption>
          </figure>

          {/* 5 Core UI Design Pillars */}
          <div className="sm:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#FED839]/15 text-[#FED839] text-[11.5px] font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Patient-First Mobile Experience</span>
            </div>

            <h3 className={`font-serif text-[19px] leading-snug ${highlightText}`}>
              Take a Deep Breath — Designed for Calm, Everyday Care
            </h3>

            <p className={`text-[13px] leading-[1.65] ${mutedText}`}>
              Every screen was crafted to reduce clinical anxiety and guide
              women seamlessly from daily skin tracking to personalized
              telehealth care.
            </p>

            <ul className="space-y-2.5 pt-1">
              {UI_PILLARS.map((pillar) => (
                <li
                  key={pillar}
                  className={`flex items-center gap-3 text-[13.5px] font-medium ${highlightText}`}
                >
                  <span
                    className={`w-5 h-5 rounded-full border ${borderClass} inline-flex items-center justify-center text-[#FED839] shrink-0`}
                  >
                    <Check className="w-3 h-3" />
                  </span>
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. 50+ MOBILE SCREENS & SKIN HEALTH ANALYSIS MATRIX
      ===================================================================== */}
      <section id="topic-mobile-screens" className="scroll-mt-16 space-y-6">
        {renderSectionHeader('50+ Mobile Screens')}

        <p className={`text-[14px] leading-[1.65] ${mutedText}`}>
          Designed over <span className={highlightText}>50+ mobile screens</span>{' '}
          covering onboarding, daily wellness dashboards, community advocacy,
          treatment notifications, guided facial scanning, and longitudinal
          Skin Health Matrix analytics.
        </p>

        {/* Interactive Skin Type & Skin Health Matrix Preview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Interactive "What is your skin type?" Card */}
          <div className={`rounded-xl p-5 space-y-4 ${cardSurface}`}>
            <div className="flex items-center justify-between">
              <span className="w-6 h-6 rounded-full bg-[#FED839] inline-flex items-center justify-center font-serif text-[9px] text-white">
                k&rsquo;ept
              </span>
              <span className={`text-[11px] ${subtleText}`}>Diagnostic Quiz</span>
            </div>

            <div>
              <h4 className={`font-serif text-[18px] leading-tight ${highlightText}`}>
                What is your skin type?
              </h4>
              <p className={`text-[12px] mt-1 ${mutedText}`}>
                Select the type closest to your skin on most days.
              </p>
            </div>

            <div className="space-y-2">
              {[
                {
                  id: 'normal' as const,
                  title: 'Normal Skin',
                  desc: 'Skin is well-balanced: neither too oily nor too dry.',
                },
                {
                  id: 'dry' as const,
                  title: 'Dry Skin',
                  desc: 'Skin can feel tight and rough and look dull.',
                },
                {
                  id: 'oily' as const,
                  title: 'Oily Skin',
                  desc: 'Skin has a glossy shine and visible pores.',
                },
              ].map((option) => {
                const isSelected = selectedSkinType === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedSkinType(option.id)}
                    className={`w-full p-3 rounded-lg border text-left flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#FED839] bg-[#FED839]/[0.07]'
                        : `${borderClass} bg-transparent`
                    }`}
                  >
                    <div>
                      <div className={`text-[12.5px] font-medium ${highlightText}`}>
                        {option.title}
                      </div>
                      <div className={`text-[11.5px] leading-[1.45] mt-0.5 ${mutedText}`}>
                        {option.desc}
                      </div>
                    </div>
                    <span
                      className={`w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center shrink-0 ${
                        isSelected ? 'border-[#FED839]' : borderClass
                      }`}
                    >
                      {isSelected && (
                        <span className="w-2 h-2 rounded-full bg-[#FED839]" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Skin Health Analysis Results & Matrix Card */}
          <div className={`rounded-xl p-5 space-y-4 ${cardSurface}`}>
            <div className="flex items-center justify-between">
              <div>
                <div className={`text-[13px] font-serif font-medium ${highlightText}`}>
                  Your Skin Analysis Results
                </div>
                <div className={`text-[10px] uppercase tracking-wider ${subtleText}`}>
                  Most Recent Results · Overall Score
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#FED839] text-[#171717] font-semibold text-[13px] flex items-center justify-center shadow-sm">
                80
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              {SKIN_MATRIX_METRICS.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <div className="flex items-center justify-between text-[11.5px]">
                    <span className={mutedText}>{metric.label}</span>
                    <span className={`font-mono font-medium ${highlightText}`}>
                      {metric.score}/100
                    </span>
                  </div>
                  <div
                    className={`w-full h-1.5 rounded-full overflow-hidden ${
                      isDark ? 'bg-white/[0.07]' : 'bg-black/[0.07]'
                    }`}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${metric.score}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: metric.color }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div
              className={`p-3 rounded-lg border ${borderClass} text-[11.5px] leading-[1.5] ${mutedText}`}
            >
              <span className={`block text-[10px] font-semibold uppercase tracking-wider mb-0.5 ${highlightText}`}>
                Did You Know
              </span>
              Using sunscreen regularly can fade your hyperpigmentation or dark
              spots and prevent further discoloration.
            </div>
          </div>
        </div>

        {/* 6 Core Screen Flow Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {SCREEN_FLOW_CARDS.map((card) => (
            <div
              key={card.title}
              className={`p-4 rounded-xl space-y-1.5 ${cardSurface}`}
            >
              <div className="text-[10.5px] font-mono text-[#FED839] uppercase tracking-wider">
                {card.tag}
              </div>
              <h4 className={`font-serif text-[16px] font-medium ${highlightText}`}>
                {card.title}
              </h4>
              <p className={`text-[12.5px] leading-[1.5] ${highlightText} opacity-90`}>
                {card.subtitle}
              </p>
              <p className={`text-[12px] leading-[1.55] pt-1 ${mutedText}`}>
                {card.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Full 9-Screen High-Resolution Showcase from Behance Board */}
        <figure className={`rounded-xl overflow-hidden p-3 sm:p-4 space-y-3 ${cardSurface}`}>
          <div className="flex items-center justify-between px-1">
            <span className={`text-[12px] font-medium ${highlightText}`}>
              High-Fidelity Mobile UI Showcase
            </span>
            <span className={`text-[11.5px] font-serif ${subtleText}`}>
              50+ Screens
            </span>
          </div>
          <img
            src="/assets/kept-health/mobile-screens-grid.jpg"
            alt="K'ept Health 50+ Mobile App Screens — Dashboard, Skin Scanner, Skin Health Matrix, and Results"
            className="w-full h-auto rounded-lg object-cover"
            loading="lazy"
            decoding="async"
          />
          <figcaption className={`px-1 text-[11.5px] italic text-center ${subtleText}`}>
            Selected screens from the 50+ mobile UI library — dashboard, skin scanner, and results
          </figcaption>
        </figure>
      </section>
    </div>
  );
};
