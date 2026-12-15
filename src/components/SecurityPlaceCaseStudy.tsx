import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Image as ImageIcon, Star } from 'lucide-react';

export interface SecurityPlaceTopic {
  id: string;
  title: string;
}

export const SECURITY_PLACE_TOPICS: SecurityPlaceTopic[] = [
  { id: 'overview', title: 'Overview' },
  { id: 'the-problem', title: 'The Problem' },
  { id: 'role-constraints', title: 'Role & Constraints' },
  { id: 'discovery', title: 'Discovery' },
  { id: 'user-research', title: 'Insights from User Research' },
  { id: 'design-principles', title: 'Design Principles' },
  { id: 'information-architecture', title: 'Information Architecture' },
  { id: 'wireframing', title: 'Wireframing' },
  { id: 'stakeholder-alignment', title: 'Stakeholder Alignment' },
  { id: 'design-system', title: 'Component Strategy & Design System' },
  { id: 'outcome-impact', title: 'Outcome & Impact' },
  { id: 'what-i-learned', title: 'What I learned' },
];

interface SecurityPlaceCaseStudyProps {
  theme: 'dark' | 'light';
}

const COLOR_TOKENS = [
  { name: 'white', type: 'Color', hex: '#ffffff', swatchBg: '#ffffff', border: true },
  { name: 'Light Grey', type: 'Color', hex: '#f8f8f8', swatchBg: '#f8f8f8', border: true },
  { name: 'Dark Grey / Primary', type: 'Color', hex: '#2e343e', swatchBg: '#2e343e' },
  { name: 'Grey / Secondary', type: 'Color', hex: '#8696aa', swatchBg: '#8696aa' },
  { name: 'Yellow (Dandelion)/50*', type: 'Color', hex: '#fff7db', swatchBg: '#fff7db', border: true },
  { name: 'Yellow (Dandelion)/300*', type: 'Color', hex: '#ffd451', swatchBg: '#ffd451' },
  { name: 'Yellow (Dandelion)/400*', type: 'Color', hex: '#e0b138', swatchBg: '#e0b138' },
  { name: 'Dirty Blue/200*', type: 'Color', hex: '#bfe7e9', swatchBg: '#bfe7e9' },
];

const SITEMAP_COLUMNS = [
  {
    id: 'reviews',
    title: 'Home Security Reviews',
    children: ['ADT', 'Brinks', 'Cove', 'Nest', 'Ring', 'SimpliSafe', 'Vivint'],
  },
  {
    id: 'comparison',
    title: 'Comparison',
    children: [
      'ADT VS SimpliSafe',
      'ADT vs Vivint',
      'ADT vs Brinks',
      'SimpliSafe vs Vivint',
      'SimpliSafe vs Brinks',
      'Vivint vs Ring',
      'ADT vs Frontpoint',
      'ADT vs Cove',
      'ADT vs Ring',
      'SimpliSafe vs Ring',
    ],
  },
  {
    id: 'guides',
    title: 'Guides',
    children: [
      'Best Home Security System',
      'Best No-Fee Home Security System',
      'Affordable Home Security System',
      'Best Wireless Security Systems',
    ],
  },
  {
    id: 'about',
    title: 'About Us',
    children: [],
  },
];

const WIREFRAME_TABS = [
  "What we like and don't like",
  'Equipment',
  'Home Automation',
  'Monitoring',
  'Installation',
  'App',
  'Support',
];

export const SecurityPlaceCaseStudy: React.FC<SecurityPlaceCaseStudyProps> = ({
  theme,
}) => {
  const isDark = theme === 'dark';
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [activeWireframeTab, setActiveWireframeTab] = useState<number>(0);
  const [hoveredSitemapCol, setHoveredSitemapCol] = useState<string | null>(null);
  const [hoveredIconIndex, setHoveredIconIndex] = useState<number | null>(11);

  const highlightText = isDark ? 'text-[#EDEDED]' : 'text-[#171717]';
  const mutedText = isDark ? 'text-[#9A9A9A]' : 'text-[#5A5A5A]';
  const subtleText = isDark ? 'text-[#666666]' : 'text-[#888888]';
  const dividerLineClass = isDark ? 'bg-white/[0.08]' : 'bg-black/[0.08]';
  const borderClass = isDark ? 'border-white/[0.08]' : 'border-black/[0.08]';
  const cardSurface = isDark
    ? 'bg-white/[0.025] border border-white/[0.07]'
    : 'bg-[#F6F5F0]/80 border border-black/[0.07]';
  const nodeBeige = isDark
    ? 'bg-[#262522] border border-white/[0.09] text-[#E5E2DC]'
    : 'bg-[#E5E2D9] border border-black/[0.08] text-[#2E343E]';
  const nodeDark = isDark
    ? 'bg-[#3B3B37] border border-white/[0.14] text-[#F5F5F0]'
    : 'bg-[#464540] text-white';

  const handleCopyHex = (hex: string) => {
    try {
      navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1600);
    } catch {
      // ignore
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

  const renderCalloutBanner = (label: string, body: string) => (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35 }}
      className="rounded-lg bg-[#2E343E] text-[#F3F4F6] px-5 py-4 text-[13.5px] leading-[1.6] shadow-sm border border-white/[0.06]"
    >
      <span className="font-semibold text-white">{label}</span> {body}
    </motion.div>
  );

  return (
    <div className="space-y-16">
      {/* =====================================================================
          HERO LOCKUP & PROJECT METADATA
      ===================================================================== */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-7"
      >
        {/* Animated Brand Header Card */}
        <div
          className={`rounded-xl p-7 sm:p-9 text-center space-y-5 overflow-hidden ${cardSurface}`}
        >
          <div className="inline-flex items-center justify-center gap-3.5">
            {/* Animated SecurityPlace S-Shield SVG Logo */}
            <motion.svg
              width="44"
              height="44"
              viewBox="0 0 56 56"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              whileHover={{ rotate: -6, scale: 1.06 }}
              transition={{ type: 'spring', stiffness: 350, damping: 18 }}
              className="shrink-0"
            >
              <motion.path
                d="M23 8H45V16H26L17 25V31H8V21L23 8Z"
                fill="#FFD451"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.6 }}
              />
              <motion.path
                d="M33 48H11V40H30L39 31V25H48V35L33 48Z"
                fill="#F3C130"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.15 }}
              />
            </motion.svg>
            <span
              className={`text-[28px] sm:text-[34px] font-bold tracking-[-0.025em] ${highlightText}`}
            >
              SecurityPlace
            </span>
          </div>

          <div
            className={`py-2.5 border-y ${borderClass} text-[13px] ${mutedText}`}
          >
            Balancing business revenue with user trust in a home security
            comparison platform.
          </div>

          <div>
            <span className="inline-block px-3.5 py-1.5 rounded text-[12px] font-medium bg-[#2B7A88] text-white shadow-xs">
              My Role : Lead UI &amp; UX Designer
            </span>
          </div>
        </div>

        {/* Project Metadata List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
          <div className={`sm:col-span-2 p-3.5 rounded-lg ${cardSurface}`}>
            <div className={`font-semibold mb-0.5 ${highlightText}`}>
              Responsibilities:
            </div>
            <div className={mutedText}>
              Product Strategy, UX Research, Information Architecture,
              Wireframing, UI Design, Design System, Stakeholder Management,
              Developer Handoff
            </div>
          </div>

          <div className={`p-3.5 rounded-lg ${cardSurface}`}>
            <span className={`font-semibold ${highlightText}`}>Timeline: </span>
            <span className={mutedText}>2 Months</span>
          </div>

          <div className={`p-3.5 rounded-lg ${cardSurface}`}>
            <span className={`font-semibold ${highlightText}`}>Platform: </span>
            <span className={mutedText}>Responsive Web</span>
          </div>

          <div className={`p-3.5 rounded-lg ${cardSurface}`}>
            <span className={`font-semibold ${highlightText}`}>Teams: </span>
            <span className={mutedText}>
              Design, Sales, Marketing, Developers
            </span>
          </div>

          <div className={`p-3.5 rounded-lg ${cardSurface}`}>
            <span className={`font-semibold ${highlightText}`}>Market: </span>
            <span className={mutedText}>United States</span>
          </div>

          <div className={`sm:col-span-2 p-3.5 rounded-lg ${cardSurface}`}>
            <span className={`font-semibold ${highlightText}`}>Impact: </span>
            <span className={mutedText}>
              40% reduction in design-to-development handoff, 100% brand
              consistency across 3 platforms.
            </span>
          </div>
        </div>
      </motion.div>

      {/* =====================================================================
          1. OVERVIEW
      ===================================================================== */}
      <section id="topic-overview" className="scroll-mt-16 space-y-4">
        {renderSectionHeader('Overview')}
        <p className={`text-[14px] ${mutedText} leading-[1.7]`}>
          Security Place is an online comparison platform helping homeowners
          discover the best home security systems in the US. Rather than selling
          products directly, the platform partnered with leading security
          providers and generated affiliate revenue whenever users signed up
          through referral links. This project wasn&apos;t simply about
          designing another comparison website. It was about solving a
          fundamental product dilemma.
        </p>
        <p className={`text-[14px] ${mutedText} leading-[1.7]`}>
          As the lead designer on the project, I worked across Product, Sales,
          Marketing and Engineering to create a comparison experience that
          supported business objectives without sacrificing credibility. The
          outcome was not only a redesigned comparison platform but also a
          scalable design framework and collaboration process that reduced
          stakeholder ambiguity and accelerated product delivery.
        </p>
      </section>

      {/* =====================================================================
          2. THE PROBLEM
      ===================================================================== */}
      <section id="topic-the-problem" className="scroll-mt-16 space-y-5">
        {renderSectionHeader('The Problem')}
        <p className={`text-[14px] ${mutedText} leading-[1.7]`}>
          Affiliate partnerships were not equal. Some providers offered
          significantly higher commissions than others. That created pressure
          from Sales and Business to increase visibility for higher-paying
          partners.
        </p>

        <div className="space-y-2">
          <div className={`text-[13px] font-semibold ${highlightText}`}>
            Business Requirement:
          </div>
          <ol
            className={`space-y-1.5 text-[13.5px] ${mutedText} list-decimal list-inside`}
          >
            <li>
              <span className={highlightText}>Top Placement</span> (Put
              preferred partners at the top of every ranking.)
            </li>
            <li>
              <span className={highlightText}>Longer Copy</span> (Show extended
              descriptions for premium brands.)
            </li>
            <li>
              <span className={highlightText}>More Features</span> (Add more
              listed features to preferred providers.)
            </li>
            <li>
              <span className={highlightText}>Stronger CTAs</span> (Give
              premium partners more prominent calls to action.)
            </li>
            <li>
              <span className={highlightText}>Reduced Visibility</span>{' '}
              (De-emphasise lower-paying partners in the layout.)
            </li>
          </ol>
        </div>

        <p className={`text-[13px] italic ${mutedText}`}>
          Note: These requirements were rational from a revenue perspective.
          Corrosive from a user perspective.
        </p>

        {renderCalloutBanner(
          'Question:',
          'How might we encourage users to choose strategic partners without making the experience feel biased?'
        )}
      </section>

      {/* =====================================================================
          3. ROLE & CONSTRAINTS + ANIMATED RANKING DECISION DIAGRAM
      ===================================================================== */}
      <section id="topic-role-constraints" className="scroll-mt-16 space-y-6">
        {renderSectionHeader('Role & Constraints')}
        <p className={`text-[14px] ${mutedText} leading-[1.7]`}>
          I owned the UX process from discovery through delivery. Scope of
          ownership areas are{' '}
          <span className={`font-medium ${highlightText}`}>
            Stakeholder workshops, Requirement gathering, Information
            architecture, UX strategy, Wireframes, UI design, Component
            library, Developer handoff
          </span>{' '}
          and{' '}
          <span className={`font-medium ${highlightText}`}>
            Cross-functional alignment.
          </span>
        </p>

        {/* Business vs User Constraints 2-Column Grid */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 gap-6 p-5 rounded-xl ${cardSurface}`}
        >
          <div className="space-y-2.5">
            <h3 className={`text-[13px] font-semibold ${highlightText}`}>
              Business Constraints
            </h3>
            <ul className={`space-y-1.5 text-[13px] ${mutedText}`}>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-current" />
                <span>Increase affiliate revenue</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-current" />
                <span>Prioritise premium partners</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-current" />
                <span>Improve conversion rates</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-current" />
                <span>Launch within deadline</span>
              </li>
            </ul>
          </div>

          <div className={`space-y-2.5 sm:pl-6 sm:border-l ${borderClass}`}>
            <h3 className={`text-[13px] font-semibold ${highlightText}`}>
              User Constraints
            </h3>
            <ul className={`space-y-1.5 text-[13px] ${mutedText}`}>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-current" />
                <span>Honest comparisons</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-current" />
                <span>Easy decision making</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-current" />
                <span>Transparent information</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-current" />
                <span>Fast scanning</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Animated Code Diagram: Fits 100% fluidly without any inner scrollbars */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`p-4 sm:p-5 rounded-xl overflow-hidden ${cardSurface}`}
        >
          <div className="w-full flex items-center justify-between gap-1.5 sm:gap-2">
            {/* Left Inputs */}
            <div className="flex flex-col gap-4 flex-1 min-w-0">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`px-2.5 py-2 rounded text-center ${nodeBeige}`}
              >
                <div className="text-[10.5px] font-medium leading-tight">
                  Commission rate
                </div>
                <div className="text-[8px] tracking-wider uppercase opacity-60 mt-0.5">
                  VARIABLE
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`px-2.5 py-2 rounded text-center ${nodeBeige}`}
              >
                <div className="text-[10.5px] font-medium leading-tight">
                  User expectation
                </div>
                <div className="text-[8px] tracking-wider uppercase opacity-60 mt-0.5">
                  CONSTANT
                </div>
              </motion.div>
            </div>

            {/* Animated Dotted Connectors In */}
            <svg
              className="w-8 sm:w-11 h-20 shrink-0 text-current opacity-40"
              viewBox="0 0 44 80"
              fill="none"
            >
              <motion.path
                d="M2 18 H38"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeDasharray="2.5 2.5"
                animate={{ strokeDashoffset: [0, -10] }}
                transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
              />
              <path
                d="M35 15 L40 18 L35 21"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <motion.path
                d="M2 62 H38"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeDasharray="2.5 2.5"
                animate={{ strokeDashoffset: [0, -10] }}
                transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
              />
              <path
                d="M35 59 L40 62 L35 65"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>

            {/* Center Node: Ranking Decision */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className={`flex-1 min-w-0 px-2.5 py-3.5 rounded text-center border ${
                isDark
                  ? 'border-white/30 bg-white/[0.03]'
                  : 'border-[#2E343E]/50 bg-white'
              }`}
            >
              <div className={`text-[10.5px] font-medium ${highlightText}`}>
                Ranking
              </div>
              <div className={`text-[10.5px] ${mutedText}`}>decision</div>
            </motion.div>

            {/* Animated Dotted Connector Out */}
            <svg
              className="w-8 sm:w-11 h-20 shrink-0 text-current opacity-40"
              viewBox="0 0 44 80"
              fill="none"
            >
              <motion.path
                d="M2 40 H38"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeDasharray="2.5 2.5"
                animate={{ strokeDashoffset: [0, -10] }}
                transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
              />
              <path
                d="M35 37 L40 40 L35 43"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>

            {/* Right Outputs: Revenue & Trust Risk */}
            <div className="flex flex-col gap-2 flex-1 min-w-0">
              <motion.div
                whileHover={{ x: 2 }}
                className={`px-2.5 py-2 rounded text-center text-[10.5px] font-medium ${nodeBeige}`}
              >
                Revenue
              </motion.div>
              <motion.div
                whileHover={{ x: 2 }}
                className={`px-2.5 py-2 rounded text-center text-[10.5px] font-medium ${nodeDark}`}
              >
                Trust risk
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =====================================================================
          4. DISCOVERY + ANIMATED UX DECISION FULCRUM DIAGRAM
      ===================================================================== */}
      <section id="topic-discovery" className="scroll-mt-16 space-y-5">
        {renderSectionHeader('Discovery')}
        <p className={`text-[14px] ${mutedText} leading-[1.7]`}>
          Every group defined &ldquo;success&rdquo; differently. I started by
          understanding both sides of the problem, interviewing Sales,
          Marketing, Product and Developers.
        </p>

        {/* Stakeholder Quotes with Cyan/Teal Left Bar */}
        <div className="space-y-2.5 py-1">
          {[
            {
              quote: '“Drive more clicks to our premium partners.”',
              team: 'Sales',
            },
            {
              quote: '“Maintain brand credibility.”',
              team: 'Marketing',
            },
            {
              quote: '“Reusable layouts.”',
              team: 'Developers',
            },
            {
              quote: '“Increase revenue without damaging trust.”',
              team: 'Leadership',
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              className="flex items-center gap-3 text-[13.5px]"
            >
              <span className="w-1 h-4 rounded-xs bg-[#8CE0E6] shrink-0" />
              <p className={mutedText}>
                <span className={`italic ${highlightText}`}>{item.quote}</span>{' '}
                - {item.team}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="space-y-2 pt-2">
          <h3 className={`text-[13px] font-semibold ${highlightText}`}>
            The Core of Conflict:
          </h3>
          <p className={`text-[14px] ${mutedText} leading-[1.7]`}>
            I mapped the tension into two competing forces. Instead of choosing
            one side, the solution needed to satisfy both with the UX decision
            acting as the fulcrum rather than the tiebreaker.
          </p>
        </div>

        {/* Animated Fulcrum Diagram: Fits 100% fluidly without any inner scrollbars */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`p-4 sm:p-5 rounded-xl overflow-hidden ${cardSurface}`}
        >
          <div className="w-full flex items-center justify-between gap-1.5 sm:gap-2">
            {/* Competing Forces */}
            <div className="flex flex-col gap-3.5 flex-1 min-w-0">
              <div className="text-center space-y-1">
                <div
                  className={`text-[8px] uppercase tracking-wider ${subtleText}`}
                >
                  BUSINESS
                </div>
                <div
                  className={`px-2.5 py-2 rounded text-[10px] font-medium leading-tight ${nodeBeige}`}
                >
                  Increase Affiliate Revenue
                </div>
              </div>

              <div className="text-center space-y-1">
                <div
                  className={`px-2.5 py-2 rounded text-[10px] font-medium leading-tight ${nodeBeige}`}
                >
                  Maintain User Trust
                </div>
                <div
                  className={`text-[8px] uppercase tracking-wider ${subtleText}`}
                >
                  USERS
                </div>
              </div>
            </div>

            {/* Converging Lines */}
            <svg
              className="w-8 sm:w-10 h-20 shrink-0 text-current opacity-35"
              viewBox="0 0 40 80"
              fill="none"
            >
              <motion.path
                d="M2 18 L38 35"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeDasharray="2 2"
                animate={{ strokeDashoffset: [0, -8] }}
                transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
              />
              <motion.path
                d="M2 62 L38 45"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeDasharray="2 2"
                animate={{ strokeDashoffset: [0, -8] }}
                transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
              />
            </svg>

            {/* Center Fulcrum Circle: UX DECISION */}
            <div className="relative flex items-center justify-center w-20 h-20 shrink-0">
              <svg
                className="absolute inset-0 w-full h-full text-[#2B7A88]/45"
                viewBox="0 0 80 80"
                fill="none"
              >
                <circle
                  cx="40"
                  cy="40"
                  r="38"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
              </svg>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={`w-[64px] h-[64px] rounded-full border-2 border-[#2B7A88] flex flex-col items-center justify-center text-center shadow-xs ${
                  isDark ? 'bg-[#11191B]' : 'bg-white'
                }`}
              >
                <span
                  className={`text-[9px] font-bold tracking-wider ${highlightText}`}
                >
                  UX
                </span>
                <span className={`text-[8px] tracking-wider ${mutedText}`}>
                  DECISION
                </span>
              </motion.div>
            </div>

            {/* Arrow to Both Satisfied */}
            <svg
              className="w-7 sm:w-9 h-8 shrink-0 text-current opacity-35"
              viewBox="0 0 36 24"
              fill="none"
            >
              <motion.path
                d="M2 12 H30"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeDasharray="2 2"
                animate={{ strokeDashoffset: [0, -8] }}
                transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
              />
              <path
                d="M27 9 L32 12 L27 15"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>

            {/* Output: Both Satisfied */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className={`w-[96px] sm:w-[110px] shrink-0 px-2.5 py-2.5 rounded text-center text-[10.5px] font-medium ${nodeDark}`}
            >
              Both satisfied
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* =====================================================================
          5. INSIGHTS FROM USER RESEARCH
      ===================================================================== */}
      <section id="topic-user-research" className="scroll-mt-16 space-y-5">
        {renderSectionHeader('Insights from User Research')}

        <div className="space-y-4">
          <div>
            <h3 className={`text-[13.5px] font-semibold ${highlightText}`}>
              Consistency reads as objectivity:
            </h3>
            <p className={`text-[13.5px] ${mutedText} leading-[1.65]`}>
              Users trusted platforms that compared providers using consistent
              evaluation criteria. Identical structure signalled identical
              scrutiny.
            </p>
          </div>

          <div>
            <h3 className={`text-[13.5px] font-semibold ${highlightText}`}>
              Extra copy reads as sponsorship:
            </h3>
            <p className={`text-[13.5px] ${mutedText} leading-[1.65]`}>
              Long descriptions for one provider immediately made rankings feel
              paid, regardless of whether the content was accurate.
            </p>
          </div>

          <div>
            <h3 className={`text-[13.5px] font-semibold ${highlightText}`}>
              Users scan horizontally, not vertically:
            </h3>
            <p className={`text-[13.5px] ${mutedText} leading-[1.65]`}>
              They relied heavily on ratings, pricing, installation, monitoring
              and smart home compatibility scanning across attributes rather
              than reading paragraphs.
            </p>
          </div>
        </div>

        {renderCalloutBanner(
          'Problem Statement:',
          'How might we increase visibility for strategic partners while maintaining the perception of unbiased product comparisons?'
        )}

        {/* Business & User Success Metrics */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 gap-6 p-5 rounded-xl ${cardSurface}`}
        >
          <div className="space-y-2">
            <h3 className={`text-[13px] font-semibold ${highlightText}`}>
              Business Success Metrics
            </h3>
            <ul className={`space-y-1.5 text-[13px] ${mutedText}`}>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-current" />
                <span>Higher partner CTR</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-current" />
                <span>Increased affiliate conversions</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-current" />
                <span>Increased engagement</span>
              </li>
            </ul>
          </div>

          <div className={`space-y-2 sm:pl-6 sm:border-l ${borderClass}`}>
            <h3 className={`text-[13px] font-semibold ${highlightText}`}>
              User Success Metrics
            </h3>
            <ul className={`space-y-1.5 text-[13px] ${mutedText}`}>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-current" />
                <span>Lower bounce rate</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-current" />
                <span>Higher comparison completion</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-current" />
                <span>Increased trust</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. DESIGN PRINCIPLES
      ===================================================================== */}
      <section id="topic-design-principles" className="scroll-mt-16 space-y-5">
        {renderSectionHeader('Design Principles')}
        <p className={`text-[14px] ${mutedText} leading-[1.7]`}>
          Five principles, defined before anything was designed. Written up
          front so that later layout debates could be resolved against a shared
          standard rather than personal preference.
        </p>

        <div className="space-y-3.5">
          {[
            {
              name: 'Transparency:',
              desc: 'Recommendations should always appear evidence-based.',
            },
            {
              name: 'Consistency:',
              desc: 'Every provider follows the same structure, without exception.',
            },
            {
              name: 'Scanability:',
              desc: 'Users should be able to compare quickly, at a glance.',
            },
            {
              name: 'Fairness:',
              desc: 'Visual hierarchy should not manipulate users.',
            },
            {
              name: 'Scalability:',
              desc: 'New providers should be easy to add to the system.',
            },
          ].map((p, idx) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
            >
              <div className={`text-[13.5px] font-semibold ${highlightText}`}>
                {p.name}
              </div>
              <div className={`text-[13.5px] ${mutedText}`}>{p.desc}</div>
            </motion.div>
          ))}
        </div>

        {renderCalloutBanner(
          'Note:',
          'All five were defined before any layout work began.'
        )}
      </section>

      {/* =====================================================================
          7. INFORMATION ARCHITECTURE + INTERACTIVE SITEMAP TREE
      ===================================================================== */}
      <section
        id="topic-information-architecture"
        className="scroll-mt-16 space-y-5"
      >
        {renderSectionHeader('Information Architecture')}
        <p className={`text-[14px] ${mutedText} leading-[1.7]`}>
          One standardised comparison experience, not seven. Instead of creating
          completely different layouts per partner, I reorganised the page into
          a single evaluation sequence every provider passes through. After that
          how all the pages will be structured.
        </p>

        {/* Interactive Site Map Hierarchy Tree (Exact per-column rounded orthogonal joints) */}
        <div className={`p-4 sm:p-5 rounded-xl overflow-hidden ${cardSurface}`}>
          {(() => {
            const hoveredIdx = SITEMAP_COLUMNS.findIndex(
              (c) => c.id === hoveredSitemapCol
            );
            const hasHover = hoveredIdx !== -1;
            const neutralLineBg = isDark
              ? 'bg-[#A39E93]/45'
              : 'bg-[#A39E93]/65';
            const neutralLineBorder = isDark
              ? 'border-[#A39E93]/45'
              : 'border-[#A39E93]/65';
            const activeLineBg = 'bg-[#2B7A88]';
            const activeLineBorder = 'border-[#2B7A88]';

            return (
              <div className="w-full flex flex-col items-center">
                {/* Root Node */}
                <div
                  className={`px-4 py-2 rounded text-center text-[11px] font-semibold shadow-2xs transition-colors duration-200 ${
                    hasHover
                      ? isDark
                        ? 'bg-[#2B7A88]/20 text-[#EDEDED] border border-[#2B7A88]/65'
                        : 'bg-[#2B7A88]/10 text-[#1F242B] border border-[#2B7A88]/55'
                      : nodeBeige
                  }`}
                >
                  <div>Home Page</div>
                  <div className="text-[9.5px] font-normal opacity-75">
                    (Security Place Site Map)
                  </div>
                </div>

                {/* Centered Vertical Stem from Root (meets trunk flush between Col 2 & Col 3) */}
                <div
                  className={`w-px h-4 transition-colors duration-200 ${
                    hasHover ? activeLineBg : neutralLineBg
                  }`}
                />

                {/* 4 Main Columns — zero grid gap + symmetric px-1 so column centers stay locked at 50% */}
                <div className="w-full grid grid-cols-4">
                  {SITEMAP_COLUMNS.map((col, colIdx) => {
                    const isColHovered = hoveredIdx === colIdx;
                    const isFirst = colIdx === 0;
                    const isLast = colIdx === SITEMAP_COLUMNS.length - 1;

                    // Exact directional highlight along the trunk from central root (between col 1 & 2)
                    const col1LeftActive = colIdx === 1 && hoveredIdx === 0;
                    const col1RightActive =
                      colIdx === 1 && (hoveredIdx === 0 || hoveredIdx === 1);
                    const col2LeftActive =
                      colIdx === 2 && (hoveredIdx === 2 || hoveredIdx === 3);
                    const col2RightActive = colIdx === 2 && hoveredIdx === 3;

                    return (
                      <div
                        key={col.id}
                        onMouseEnter={() => setHoveredSitemapCol(col.id)}
                        onMouseLeave={() => setHoveredSitemapCol(null)}
                        className="flex flex-col items-center min-w-0"
                      >
                        {/* Top Branch Connector Rail (Zero Overhang, Rounded Outer Elbows) */}
                        <div className="relative w-full h-5">
                          {isFirst ? (
                            <span
                              className={`pointer-events-none absolute top-0 bottom-0 left-1/2 right-0 border-t border-l rounded-tl-lg transition-colors duration-200 ${
                                isColHovered
                                  ? `${activeLineBorder} z-10`
                                  : neutralLineBorder
                              }`}
                            />
                          ) : isLast ? (
                            <span
                              className={`pointer-events-none absolute top-0 bottom-0 left-0 right-1/2 border-t border-r rounded-tr-lg transition-colors duration-200 ${
                                isColHovered
                                  ? `${activeLineBorder} z-10`
                                  : neutralLineBorder
                              }`}
                            />
                          ) : (
                            <>
                              {/* Left half of horizontal trunk across interior column */}
                              <span
                                className={`pointer-events-none absolute top-0 left-0 right-1/2 h-px transition-colors duration-200 ${
                                  col1LeftActive || col2LeftActive
                                    ? `${activeLineBg} z-10`
                                    : neutralLineBg
                                }`}
                              />
                              {/* Right half of horizontal trunk across interior column */}
                              <span
                                className={`pointer-events-none absolute top-0 left-1/2 right-0 h-px transition-colors duration-200 ${
                                  col1RightActive || col2RightActive
                                    ? `${activeLineBg} z-10`
                                    : neutralLineBg
                                }`}
                              />
                              {/* Centered downward stem from trunk into interior category */}
                              <span
                                className={`pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px transition-colors duration-200 ${
                                  isColHovered
                                    ? `${activeLineBg} z-10`
                                    : neutralLineBg
                                }`}
                              />
                            </>
                          )}
                        </div>

                        {/* Category & Child Pages Column Content */}
                        <div className="w-full px-1 flex flex-col items-center min-w-0">
                          {/* Category Box */}
                          <div
                            className={`w-full px-1.5 py-1.5 rounded text-center text-[9.5px] font-semibold leading-tight transition-colors duration-200 ${
                              isColHovered
                                ? 'bg-[#2B7A88] border border-[#2B7A88] text-white shadow-xs'
                                : nodeBeige
                            }`}
                          >
                            {col.title}
                          </div>

                          {/* Child Pages Tree (Flush Rounded L-Elbows terminating at exact 50% of last card) */}
                          {col.children.length > 0 && (
                            <div className="w-full flex flex-col">
                              {col.children.map((child, childIdx) => {
                                const isLastChild =
                                  childIdx === col.children.length - 1;
                                const railBg = isColHovered
                                  ? activeLineBg
                                  : neutralLineBg;
                                const railBorder = isColHovered
                                  ? activeLineBorder
                                  : neutralLineBorder;

                                return (
                                  <div
                                    key={child}
                                    className="w-full flex flex-col min-w-0"
                                  >
                                    {/* Inter-row vertical bridge flush with category / previous row */}
                                    <div
                                      className={`relative w-full ${
                                        childIdx === 0 ? 'h-2' : 'h-1.5'
                                      }`}
                                    >
                                      <span
                                        className={`pointer-events-none absolute left-2 top-0 bottom-0 w-px transition-colors duration-200 ${railBg}`}
                                      />
                                    </div>

                                    {/* Child row with exact rounded L-elbow to vertical midpoint */}
                                    <div className="relative flex items-stretch pl-4 min-w-0">
                                      {!isLastChild && (
                                        <span
                                          className={`pointer-events-none absolute left-2 top-0 bottom-0 w-px transition-colors duration-200 ${railBg}`}
                                        />
                                      )}
                                      <span
                                        className={`pointer-events-none absolute left-2 top-0 h-1/2 w-2 border-l border-b rounded-bl-md transition-colors duration-200 ${railBorder}`}
                                      />
                                      <div
                                        className={`flex-1 min-w-0 px-1.5 py-1 rounded text-[8.5px] leading-tight text-center transition-colors duration-200 ${
                                          isColHovered
                                            ? isDark
                                              ? 'bg-[#2B7A88]/20 text-[#EDEDED] border border-[#2B7A88]/55'
                                              : 'bg-[#2B7A88]/12 text-[#1F242B] border border-[#2B7A88]/45'
                                            : nodeBeige
                                        }`}
                                      >
                                        {child}
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* =====================================================================
          8. WIREFRAMING + 4 INTERACTIVE LOW-FIDELITY WIREFRAME SCREENS
      ===================================================================== */}
      <section id="topic-wireframing" className="scroll-mt-16 space-y-5">
        {renderSectionHeader('Wireframing')}
        <p className={`text-[14px] ${mutedText} leading-[1.7]`}>
          Rather than designing screens immediately, I first validated layout
          structure. This reduced subjective feedback and moved the conversation
          from taste to logic.
        </p>

        <ul className={`space-y-1 text-[13.5px] ${mutedText}`}>
          <li>· Hierarchy</li>
          <li>· Information density</li>
          <li>· Comparison flow</li>
          <li>· CTA placement</li>
        </ul>

        <p className={`text-[14px] ${mutedText} leading-[1.7]`}>
          This allowed Sales to approve content placement before visual design
          began—the single highest leverage change in the whole process.
        </p>

        <div className="space-y-2 pt-1">
          <p className={`text-[14px] ${mutedText} leading-[1.7]`}>
            <span className={`font-semibold ${highlightText}`}>
              Balancing Business &amp; Trust:
            </span>{' '}
            Instead of making preferred partners obviously larger or more
            detailed, I introduced subtle hierarchy. Preferred partners
            benefited through:
          </p>
          <ul className={`space-y-1 text-[13.5px] ${mutedText}`}>
            <li>· Higher placement</li>
            <li>· Better supporting imagery</li>
            <li>· &ldquo;Editor&apos;s Choice&rdquo; badges where justified</li>
            <li>· Richer supporting content backed by evaluation criteria</li>
          </ul>
        </div>

        {renderCalloutBanner(
          'Note:',
          'Every provider still followed an identical layout. This preserved perceived fairness while supporting commercial goals.'
        )}

        {/* Interactive 4-Screen Wireframe Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {/* Wireframe 1: Hero & Featured Logos */}
          <motion.div
            whileHover={{ y: -2 }}
            className="rounded-lg overflow-hidden border border-black/15 bg-[#EFEFEF] text-[#222222] shadow-xs flex flex-col justify-between"
          >
            <div className="h-2 bg-[#1A1A1A]" />
            <div className="p-3.5 space-y-3 flex-1">
              <div className="flex items-center justify-between text-[8px] font-bold">
                <span>LOGO</span>
                <div className="flex gap-2 font-normal text-[#666]">
                  <span>Home Security</span>
                  <span>Smart Home</span>
                  <span>About Us</span>
                </div>
              </div>

              <div className="grid grid-cols-12 gap-2.5 items-center pt-1">
                <div className="col-span-7 space-y-1.5">
                  <div className="text-[10px] font-bold leading-tight">
                    Unc erat odio, faucibus vitae
                  </div>
                  <div className="space-y-1 text-[6.5px] text-[#666] leading-tight">
                    <p>
                      unc erat odio, faucibus vitae massa at, tincidunt laoreet
                      risus. Sed in purus sodales.
                    </p>
                    <p>
                      lectus id quam imperdiet, id scelerisque dolor euismod.
                    </p>
                  </div>
                </div>
                <div className="col-span-5 aspect-square rounded bg-[#D8D8D8] flex items-center justify-center text-[#555]">
                  <ImageIcon className="w-4 h-4" />
                </div>
              </div>
            </div>

            <div className="px-3.5 py-2 bg-[#E2E2E2] space-y-1.5">
              <div className="text-[7px] text-center text-[#555]">
                Featured in
              </div>
              <div className="flex items-center justify-between text-[6.5px] font-semibold text-[#555]">
                <span className="inline-flex items-center gap-0.5 bg-[#222] text-white px-1.5 py-0.5 rounded-full">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500 text-[6px] flex items-center justify-center">
                    A
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-500 text-[6px] flex items-center justify-center">
                    J
                  </span>
                </span>
                <span>LOGO</span>
                <span>LOGO</span>
                <span>LOGO</span>
                <span>LOGO</span>
                <span>LOGO</span>
              </div>
            </div>
          </motion.div>

          {/* Wireframe 2: Expert Hands-On Reviews */}
          <motion.div
            whileHover={{ y: -2 }}
            className="rounded-lg overflow-hidden border border-black/15 bg-white text-[#222222] shadow-xs flex flex-col"
          >
            <div className="h-2 bg-[#1A1A1A]" />
            <div className="p-3.5 space-y-2.5 flex-1">
              <div className="flex items-center justify-between text-[8px] font-bold">
                <span>LOGO</span>
                <div className="flex gap-2 font-normal text-[#666]">
                  <span>Home Security</span>
                  <span>Smart Home</span>
                  <span>About Us</span>
                </div>
              </div>

              <div className="relative space-y-1">
                <div className="text-[10.5px] font-bold flex items-center gap-1.5">
                  <span>Expert Hands-On Reviews</span>
                  <span className="w-3.5 h-3.5 rounded-full bg-[#334155] text-white text-[7px] inline-flex items-center justify-center">
                    N
                  </span>
                </div>
                <p className="text-[6.5px] text-[#666] leading-tight">
                  Nam egestas sapien vitae justo faucibus vulputate. Lorem ipsum
                  dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                {[1, 2].map((card) => (
                  <div
                    key={card}
                    className="p-2 rounded bg-[#EBEBEB] space-y-1.5"
                  >
                    <div className="flex items-center gap-1.5">
                      <div className="w-3.5 h-3.5 rounded-full bg-[#C8C8C8]" />
                      <div className="text-[6px] text-[#666]">Nam egestas</div>
                    </div>
                    <div className="text-[6px] text-[#555] leading-tight">
                      Nam egestas sapien vitae justo faucibus vulputate.
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Wireframe 3: Frequently Asked Questions */}
          <motion.div
            whileHover={{ y: -2 }}
            className="rounded-lg overflow-hidden border border-black/15 bg-white text-[#222222] shadow-xs p-3.5 space-y-2.5"
          >
            <div className="text-[6.5px] text-[#666]">
              <span className="underline font-semibold">Back</span> | Home
              Security FAQs
            </div>
            <div className="text-[10.5px] font-bold">
              Frequently Asked Questions
            </div>
            <div className="h-24 rounded bg-[#E6E6E6] flex items-center justify-center text-[#555]">
              <ImageIcon className="w-4 h-4" />
            </div>
            <div className="flex items-center justify-between pt-1 text-[7.5px] font-semibold underline">
              <span className="inline-flex items-center gap-1">
                Choosing a security system
                <span className="inline-flex -space-x-1">
                  <span className="w-3 h-3 rounded-full bg-rose-600 text-white text-[6px] flex items-center justify-center">
                    R
                  </span>
                  <span className="w-3 h-3 rounded-full bg-blue-600 text-white text-[6px] flex items-center justify-center">
                    A
                  </span>
                  <span className="w-3 h-3 rounded-full bg-emerald-600 text-white text-[6px] flex items-center justify-center">
                    V
                  </span>
                </span>
              </span>
              <span>Home security equipment</span>
            </div>
          </motion.div>

          {/* Wireframe 4: Interactive ADT Security System Review Tabs */}
          <motion.div
            whileHover={{ y: -2 }}
            className="rounded-lg overflow-hidden border border-black/15 bg-white text-[#222222] shadow-xs p-3.5 space-y-2"
          >
            <div className="text-[10px] font-bold underline">
              ADT Security System Review
            </div>
            <p className="text-[6px] text-[#666] leading-tight">
              Nam egestas sapien vitae justo faucibus vulputate. Lorem ipsum
              dolor sit amet, consectetur adipiscing elit.
            </p>
            <div className="h-16 rounded bg-[#E6E6E6] flex items-center justify-center text-[#555] relative">
              <ImageIcon className="w-4 h-4" />
              <span className="absolute bottom-1 right-1 inline-flex gap-0.5 bg-[#222] text-white px-1 py-0.5 rounded-full text-[6px]">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500 flex items-center justify-center">
                  A
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-teal-500 flex items-center justify-center">
                  V
                </span>
              </span>
            </div>

            {/* Interactive Wireframe Tabs */}
            <div className="flex flex-wrap items-center gap-1 pt-0.5">
              <span className="text-[6px] font-bold">Tabs:</span>
              {WIREFRAME_TABS.map((tab, idx) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveWireframeTab(idx)}
                  className={`text-[6px] px-1.5 py-0.5 rounded cursor-pointer transition-colors ${
                    activeWireframeTab === idx
                      ? 'bg-[#111827] text-white font-semibold shadow-2xs'
                      : 'text-[#8A8F98] hover:text-[#222222] hover:bg-black/5 font-normal'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-12 gap-2 pt-1 items-start">
              <div className="col-span-3 rounded bg-[#E6E6E6] p-1.5 flex flex-col items-center justify-center text-center">
                <div className="w-3.5 h-3.5 rounded-full bg-[#C4C4C4] mb-1" />
                <span className="text-[6px] font-bold">ADT</span>
              </div>
              <div className="col-span-4 space-y-0.5">
                <div className="text-[6.5px] font-bold underline">
                  What We Like
                </div>
                <div className="text-[5.5px] text-[#555]">
                  • Nam egestas sapien vitae
                </div>
                <div className="text-[5.5px] text-[#555]">
                  • Justo faucibus vulputate
                </div>
              </div>
              <div className="col-span-5 space-y-0.5">
                <div className="text-[6.5px] font-bold underline">
                  What We Don&apos;t Like
                </div>
                <div className="text-[5.5px] text-[#555]">
                  • Nam egestas sapien vitae
                </div>
                <div className="text-[5.5px] text-[#555]">
                  • Justo faucibus vulputate
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          9. STAKEHOLDER ALIGNMENT
      ===================================================================== */}
      <section
        id="topic-stakeholder-alignment"
        className="scroll-mt-16 space-y-5"
      >
        {renderSectionHeader('Stakeholder Alignment')}
        <p className={`text-[14px] ${mutedText} leading-[1.7]`}>
          The biggest project risk wasn&apos;t design. It was communication.
          Sales continuously requested layout changes after visual design had
          already started—producing duplicated work, inconsistent decisions and
          delivery delays.
        </p>

        <div className="space-y-2.5">
          <h3 className={`text-[13px] font-semibold ${highlightText}`}>
            My Solution - A Structured Approval:
          </h3>
          <ul className={`space-y-1.5 text-[13.5px] ${mutedText}`}>
            <li>· Requirements</li>
            <li>· Content Structure</li>
            <li>· Information Architecture</li>
            <li>· Low Fidelity Wireframes</li>
            <li className="py-0.5">
              <span className="inline-block px-2.5 py-0.5 rounded-xs bg-[#2B7A88] text-white font-medium shadow-2xs">
                · Sales Approval
              </span>
            </li>
            <li>· High Fidelity UI</li>
            <li>· Development</li>
          </ul>
        </div>

        {renderCalloutBanner(
          '',
          'Design churn dropped significantly because structural decisions were approved before visual polish. Nothing expensive got built on an unapproved foundation.'
        )}

        <div className="space-y-3 pt-2">
          <h3 className={`text-[13.5px] font-semibold ${highlightText}`}>
            Cross Functional Collaboration
          </h3>
          <p className={`text-[14px] ${mutedText} leading-[1.7]`}>
            Weekly alignment sessions replaced ad-hoc feedback. Shared
            documentation gave every team one source of truth.
          </p>
          <ul className={`space-y-1 text-[13.5px] ${mutedText}`}>
            <li>· Approved IA</li>
            <li>· Content checklist</li>
            <li>· Component inventory</li>
            <li>· Design specifications</li>
          </ul>
          <p className={`text-[14px] ${mutedText} leading-[1.7]`}>
            Developers could begin implementation with fewer clarification
            meetings.
          </p>
        </div>
      </section>

      {/* =====================================================================
          10. COMPONENT STRATEGY & DESIGN SYSTEM (ZERO INNER SCROLLBARS)
      ===================================================================== */}
      <section id="topic-design-system" className="scroll-mt-16 space-y-6">
        {renderSectionHeader('Component Strategy & Design System')}
        <p className={`text-[14px] ${mutedText} leading-[1.7]`}>
          Building blocks for consistency and scale. I converted repeated UI
          patterns into reusable components, then formalised the foundations
          underneath them to speed up future launches.
        </p>

        {/* Component Library & Design System Foundation Lists */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 gap-6 p-5 rounded-xl ${cardSurface}`}
        >
          <div className="space-y-2">
            <h3 className={`text-[13px] font-semibold ${highlightText}`}>
              Component Library:
            </h3>
            <ul className={`space-y-1 text-[13px] ${mutedText}`}>
              <li>· Comparison Card</li>
              <li>· Rating Module</li>
              <li>· Pricing Card</li>
              <li>· CTA Section</li>
              <li>· Feature Badge</li>
              <li>· Benefit List</li>
              <li>· Review Block</li>
              <li>· FAQ Accordion etc..</li>
            </ul>
          </div>

          <div className={`space-y-2 sm:pl-6 sm:border-l ${borderClass}`}>
            <h3 className={`text-[13px] font-semibold ${highlightText}`}>
              Design System Foundation:
            </h3>
            <ul className={`grid grid-cols-2 gap-x-3 gap-y-1 text-[13px] ${mutedText}`}>
              <li>· Typography</li>
              <li>· Spacing</li>
              <li>· Grid</li>
              <li>· Buttons</li>
              <li>· Cards</li>
              <li>· Ratings</li>
              <li>· Icons</li>
              <li>· Badges</li>
              <li>· Forms</li>
              <li>· Navigation</li>
              <li>· States</li>
              <li>· Responsive</li>
            </ul>
          </div>
        </div>

        {/* Full-Width Interactive Design System Bento Showcase (Fits 100% cleanly) */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            {/* Left: Brand Primitives + Interactive Icon Button State Grid */}
            <div className="sm:col-span-5 flex flex-col gap-4">
              <div
                className={`p-4 rounded-xl flex items-center justify-center flex-1 min-h-[150px] overflow-hidden ${cardSurface}`}
              >
                <svg
                  width="135"
                  height="110"
                  viewBox="0 0 140 120"
                  fill="none"
                >
                  <motion.rect
                    x="25"
                    y="12"
                    width="68"
                    height="44"
                    rx="10"
                    fill="#FFF7DB"
                    animate={{ y: [12, 9, 12] }}
                    transition={{ repeat: Infinity, duration: 4 }}
                  />
                  <motion.rect
                    x="68"
                    y="18"
                    width="52"
                    height="20"
                    rx="6"
                    fill="#2E343E"
                    animate={{ x: [68, 71, 68] }}
                    transition={{ repeat: Infinity, duration: 3.5 }}
                  />
                  <path d="M12 32 L54 74 L12 74 Z" fill="#FFD451" />
                  <path
                    d="M72 78 A24 24 0 0 1 120 78"
                    stroke="#FFD451"
                    strokeWidth="14"
                  />
                  <circle
                    cx="58"
                    cy="82"
                    r="20"
                    stroke="#BFE7E9"
                    strokeWidth="12"
                  />
                </svg>
              </div>

              {/* Interactive Icon Button State Grid */}
              <div className="p-3.5 rounded-xl bg-white text-[#2E343E] border border-black/10 shadow-xs overflow-hidden">
                <div className="grid grid-cols-6 gap-1.5">
                  {Array.from({ length: 24 }).map((_, i) => {
                    const row = Math.floor(i / 6);
                    const col = i % 6;
                    const isYellow = col === 0 && row < 3;
                    const isDarkBtn = col === 1 && row < 3;
                    const isSoft = col === 2 && row < 3;
                    const isHovered = hoveredIconIndex === i;
                    return (
                      <button
                        key={i}
                        type="button"
                        onMouseEnter={() => setHoveredIconIndex(i)}
                        className={`h-6 rounded flex items-center justify-center text-[9px] font-bold transition-colors cursor-pointer ${
                          isHovered ? 'ring-1 ring-[#2B7A88]' : ''
                        } ${
                          isYellow
                            ? 'bg-[#FFD451] text-[#2E343E]'
                            : isDarkBtn
                            ? 'bg-[#2E343E] text-white'
                            : isSoft
                            ? 'bg-[#EAECEF] text-[#2E343E]'
                            : 'border border-black/10 text-[#666]'
                        } ${row === 3 ? 'opacity-40' : ''}`}
                      >
                        ×
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: SecurityPlace Main Color Scheme 2025 (Click to copy HEX) */}
            <div className="sm:col-span-7 p-4 rounded-xl bg-white text-[#2E343E] border border-black/10 shadow-xs space-y-3 overflow-hidden">
              <div className="text-[10.5px] font-bold tracking-tight">
                SecurityPlace Main Color Scheme 2025
              </div>

              {/* Top Swatch Bar */}
              <div className="grid grid-cols-6 gap-1.5 h-10">
                <div className="rounded-xs bg-[#F8F8F8] border border-black/10" />
                <div className="col-span-2 rounded-xs bg-[#2E343E]" />
                <div className="rounded-xs bg-[#FFF7DB] border border-black/10" />
                <div className="rounded-xs bg-[#FFD451]" />
                <div className="rounded-xs bg-[#BFE7E9]" />
              </div>

              {/* Token Rows */}
              <div className="space-y-1">
                <div className="grid grid-cols-12 text-[8.5px] font-bold text-[#666] pb-1 border-b border-black/10">
                  <span className="col-span-6">Name</span>
                  <span className="col-span-2">Type</span>
                  <span className="col-span-4">HEX</span>
                </div>
                {COLOR_TOKENS.map((t) => (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => handleCopyHex(t.hex)}
                    title={`Copy ${t.hex}`}
                    className="w-full grid grid-cols-12 items-center py-1 text-left text-[8.5px] rounded hover:bg-black/[0.04] transition-colors cursor-pointer"
                  >
                    <span className="col-span-6 font-medium truncate pr-1">
                      {t.name}
                    </span>
                    <span className="col-span-2 text-[#777]">{t.type}</span>
                    <span className="col-span-4 inline-flex items-center gap-1.5 font-mono text-[8px]">
                      <span
                        className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                          t.border ? 'border border-black/20' : ''
                        }`}
                        style={{ backgroundColor: t.swatchBg }}
                      />
                      <span>
                        {copiedHex === t.hex
                          ? 'Copied!'
                          : t.hex.replace('#', '')}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Interactive Button Component Matrix (Fits 100% without scrollbars) */}
          <div className="p-4 rounded-xl bg-white text-[#2E343E] border border-black/10 shadow-xs overflow-hidden">
            <div className="w-full grid grid-cols-3 sm:grid-cols-6 gap-2">
              {[0, 1, 2, 3].map((row) => (
                <React.Fragment key={row}>
                  {/* Col 1: Yellow Rect */}
                  <button
                    type="button"
                    className={`px-2 py-1.5 rounded text-[8.5px] font-semibold bg-[#FFD451] text-[#2E343E] hover:brightness-95 transition cursor-pointer ${
                      row === 3 ? 'opacity-40' : ''
                    }`}
                  >
                    + Button +
                  </button>
                  {/* Col 2: Dark Rect */}
                  <button
                    type="button"
                    className={`px-2 py-1.5 rounded text-[8.5px] font-semibold bg-[#2E343E] text-white hover:bg-[#3B424E] transition cursor-pointer ${
                      row === 3 ? 'opacity-40' : ''
                    }`}
                  >
                    + Button +
                  </button>
                  {/* Col 3: Outline Rect */}
                  <button
                    type="button"
                    className={`px-2 py-1.5 rounded text-[8.5px] font-semibold border border-[#2E343E]/40 text-[#2E343E] hover:bg-black/5 transition cursor-pointer ${
                      row === 3 ? 'opacity-40' : ''
                    }`}
                  >
                    + Button +
                  </button>
                  {/* Col 4: Ghost Rect */}
                  <button
                    type="button"
                    className={`px-2 py-1.5 rounded text-[8.5px] font-semibold bg-[#F3F4F6] text-[#2E343E] hover:bg-[#E5E7EB] transition cursor-pointer ${
                      row === 3 ? 'opacity-40' : ''
                    }`}
                  >
                    + Button +
                  </button>
                  {/* Col 5: Yellow Pill */}
                  <button
                    type="button"
                    className={`px-2 py-1.5 rounded-full text-[8.5px] font-semibold bg-[#FFD451] text-[#2E343E] hover:brightness-95 transition cursor-pointer ${
                      row === 3 ? 'opacity-40' : ''
                    }`}
                  >
                    + Button +
                  </button>
                  {/* Col 6: Dark Pill */}
                  <button
                    type="button"
                    className={`px-2 py-1.5 rounded-full text-[8.5px] font-semibold bg-[#2E343E] text-white hover:bg-[#3B424E] transition cursor-pointer ${
                      row === 3 ? 'opacity-40' : ''
                    }`}
                  >
                    + Button +
                  </button>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {renderCalloutBanner(
          'Why It Mattered:',
          'Faster iteration, Consistent experience, Easier development, Future scalability'
        )}
      </section>

      {/* =====================================================================
          11. OUTCOME & IMPACT
      ===================================================================== */}
      <section id="topic-outcome-impact" className="scroll-mt-16 space-y-5">
        {renderSectionHeader('Outcome & Impact')}
        <p className={`text-[14px] ${mutedText} leading-[1.7]`}>
          <span className="inline-block px-2 py-0.5 mr-1.5 rounded-xs bg-[#2B7A88] text-white font-medium">
            Both sides won.
          </span>
          The platform let users compare providers faster and reach partner
          pages with fewer decision points while the business kept strategic
          placement for high-value partners without the rankings feeling
          promotional.
        </p>

        <div className="space-y-2">
          <h3 className={`text-[13px] font-semibold ${highlightText}`}>
            Impact:
          </h3>
          <ul className={`space-y-1.5 text-[13.5px] ${mutedText}`}>
            <li>· Faster campaign launches</li>
            <li>· Consistent comparison experience</li>
            <li>· Reduced stakeholder ambiguity</li>
            <li>· Scalable content</li>
            <li>· Fewer revision cycles</li>
            <li>· Faster design approvals</li>
            <li>· Improved Sales &amp; Product team collaboration</li>
          </ul>
        </div>
      </section>

      {/* =====================================================================
          12. WHAT I LEARNED + ANIMATED VENN DIAGRAM & REFLECTION
      ===================================================================== */}
      <section id="topic-what-i-learned" className="scroll-mt-16 space-y-6">
        {renderSectionHeader('What I learned')}
        <p className={`text-[14px] ${mutedText} leading-[1.7]`}>
          <span className="italic text-[#2B7A88] dark:text-[#58B8C7] font-medium">
            Great UX isn&apos;t about choosing users over business, or business
            over users. It&apos;s about designing systems where both succeed.
          </span>{' '}
          By creating structured workflows, reusable components and objective
          comparison frameworks, I helped align commercial priorities with user
          trust—turning a source of organisational friction into a scalable
          product process.
        </p>

        {/* Animated Venn Diagram: Revenue + Trust = Centered Convex Lens Overlap */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className={`py-7 px-4 rounded-xl flex flex-col items-center justify-center overflow-hidden ${cardSurface}`}
        >
          <div className="w-full max-w-[320px] flex flex-col items-center">
            <svg
              className="w-full h-auto overflow-visible"
              viewBox="0 0 320 184"
              fill="none"
              role="img"
              aria-label="Venn diagram showing Revenue and Trust intersecting in a centered convex lens representing Shared Overlap"
            >
              <defs>
                {/* Smooth optical biconvex lens shading */}
                <linearGradient
                  id="sp-venn-lens-fill"
                  x1="138"
                  y1="44"
                  x2="182"
                  y2="140"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#3593A3" />
                  <stop offset="52%" stopColor="#2B7A88" />
                  <stop offset="100%" stopColor="#1F5F6B" />
                </linearGradient>

                <filter
                  id="sp-venn-lens-glow"
                  x="120"
                  y="28"
                  width="80"
                  height="128"
                  filterUnits="userSpaceOnUse"
                  colorInterpolationFilters="sRGB"
                >
                  <feDropShadow
                    dx="0"
                    dy="3"
                    stdDeviation="5"
                    floodColor="#2B7A88"
                    floodOpacity={isDark ? '0.38' : '0.24'}
                  />
                </filter>
              </defs>

              {/* Outer Dashed Orbit — centered at exact diagram midpoint (160, 92) */}
              <circle
                cx="160"
                cy="92"
                r="82"
                stroke="#A39E93"
                strokeOpacity={isDark ? '0.35' : '0.5'}
                strokeWidth="1"
                strokeDasharray="3 3"
              />

              {/* Left Circle: Revenue — center (116, 92), radius 66 */}
              <motion.g
                initial={{ x: -12, opacity: 0.85 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <circle
                  cx="116"
                  cy="92"
                  r="66"
                  fill={isDark ? '#262522' : '#E5E2D9'}
                  stroke={
                    isDark
                      ? 'rgba(255, 255, 255, 0.11)'
                      : 'rgba(0, 0, 0, 0.09)'
                  }
                  strokeWidth="1"
                />
                <text
                  x="94"
                  y="92"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={isDark ? '#E5E2DC' : '#2E343E'}
                  fontSize="11.5"
                  fontWeight="500"
                >
                  Revenue
                </text>
              </motion.g>

              {/* Right Circle: Trust — center (204, 92), radius 66 */}
              <motion.g
                initial={{ x: 12, opacity: 0.85 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <circle
                  cx="204"
                  cy="92"
                  r="66"
                  fill={isDark ? '#262522' : '#E5E2D9'}
                  stroke={
                    isDark
                      ? 'rgba(255, 255, 255, 0.11)'
                      : 'rgba(0, 0, 0, 0.09)'
                  }
                  strokeWidth="1"
                />
                <text
                  x="226"
                  y="92"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={isDark ? '#E5E2DC' : '#2E343E'}
                  fontSize="11.5"
                  fontWeight="500"
                >
                  Trust
                </text>
              </motion.g>

              {/* Exact Mathematical Biconvex Lens Intersection at (160, 92) */}
              <motion.g
                initial={{ scale: 0.82, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.18,
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: '160px 92px' }}
                filter="url(#sp-venn-lens-glow)"
              >
                {/* True dual-arc convex lens formed by intersecting r=66 circles at x=116 & x=204 */}
                <path
                  d="M 160 42.81 A 66 66 0 0 1 160 141.19 A 66 66 0 0 1 160 42.81 Z"
                  fill="url(#sp-venn-lens-fill)"
                  stroke={
                    isDark
                      ? 'rgba(140, 224, 230, 0.38)'
                      : 'rgba(255, 255, 255, 0.45)'
                  }
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                {/* Subtle optical inner highlight curve concentric with the left convex face */}
                <path
                  d="M 156.3 54 A 61 61 0 0 0 156.3 130"
                  stroke="rgba(255, 255, 255, 0.28)"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
              </motion.g>

              {/* Subtle crisp re-stroke of both circle arcs so perimeter continuity stays razor sharp */}
              <circle
                cx="116"
                cy="92"
                r="66"
                fill="none"
                stroke={
                  isDark
                    ? 'rgba(255, 255, 255, 0.1)'
                    : 'rgba(0, 0, 0, 0.08)'
                }
                strokeWidth="0.9"
                pointerEvents="none"
              />
              <circle
                cx="204"
                cy="92"
                r="66"
                fill="none"
                stroke={
                  isDark
                    ? 'rgba(255, 255, 255, 0.1)'
                    : 'rgba(0, 0, 0, 0.08)'
                }
                strokeWidth="0.9"
                pointerEvents="none"
              />
            </svg>

            <div className={`mt-1.5 text-[10px] font-medium tracking-wide ${mutedText}`}>
              Shared Overlap
            </div>
          </div>
        </motion.div>

        {/* Reflection */}
        <div className="space-y-3 pt-2">
          <h3 className={`text-[13.5px] font-semibold ${highlightText}`}>
            Reflection:
          </h3>
          <p className="text-[14px] italic text-[#2B7A88] dark:text-[#58B8C7] leading-[1.7]">
            Looking back, the biggest achievement wasn&apos;t the interface
            itself. It was creating alignment across teams with competing
            priorities.
          </p>
          <p className={`text-[14px] ${mutedText} leading-[1.7]`}>
            The final solution demonstrated that affiliate-driven businesses
            don&apos;t have to compromise credibility to achieve commercial
            success. By combining transparent comparison frameworks, scalable
            design systems and a structured collaboration process, we delivered
            an experience that supported business growth while reinforcing user
            trust.
          </p>
        </div>

        {/* Footer 3-Star Divider */}
        <div className="pt-8 flex items-center gap-4 opacity-40">
          <div className={`h-px flex-1 ${dividerLineClass}`} />
          <div className="flex items-center gap-2.5">
            <Star className="w-3.5 h-3.5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-3.5 h-3.5 fill-current" />
          </div>
          <div className={`h-px flex-1 ${dividerLineClass}`} />
        </div>
      </section>
    </div>
  );
};
