import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Compass,
  MapPin,
  BookOpen,
  Calendar,
  Users,
  ShieldCheck,
  Layers,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Clock,
  Star,
  MessageSquare,
  Phone,
  Settings,
  ChevronRight,
  Globe2,
  Smartphone,
  Eye,
  Activity,
  HeartHandshake,
} from 'lucide-react';

export interface TourMeAppTopic {
  id: string;
  title: string;
}

export const TOUR_ME_APP_TOPICS: TourMeAppTopic[] = [
  { id: 'overview', title: 'The Overview' },
  { id: 'challenge', title: 'The Challenge' },
  { id: 'defining-experience', title: 'Defining the Experience' },
  { id: 'product-strategy', title: 'The Product Strategy' },
  { id: 'experience-architecture', title: 'Experience Architecture' },
  { id: 'strategy-to-experience', title: 'Translating Strategy Into Experience' },
  { id: 'real-constraints', title: 'Designing Within Real Constraints' },
  { id: 'the-outcome', title: 'The Outcome' },
  { id: 'measuring-quality', title: 'Measuring Experience Quality' },
  { id: 'reflection', title: 'Reflection' },
];

interface TourMeAppCaseStudyProps {
  theme: 'dark' | 'light';
}

export const TourMeAppCaseStudy: React.FC<TourMeAppCaseStudyProps> = ({ theme }) => {
  const isDark = theme === 'dark';
  const [activePersona, setActivePersona] = useState<number>(0);
  const [activeStage, setActiveStage] = useState<number>(0);
  const [activeDecision, setActiveDecision] = useState<number>(0);

  const mutedText = isDark ? 'text-[#888888]' : 'text-[#666666]';
  const subtleText = isDark ? 'text-[#525252]' : 'text-[#999999]';
  const highlightText = isDark ? 'text-[#EDEDED]' : 'text-[#171717]';
  const cardBg = isDark
    ? 'bg-white/[0.03] border-white/[0.08]'
    : 'bg-black/[0.025] border-black/[0.08]';
  const pillBg = isDark ? 'bg-white/[0.06] text-[#D4D4D8]' : 'bg-black/[0.05] text-[#3F3F46]';
  const activePillBg = isDark
    ? 'bg-white text-black font-medium'
    : 'bg-black text-white font-medium';
  const dividerLineClass = isDark ? 'bg-white/[0.08]' : 'bg-black/[0.08]';

  const specs = [
    { label: 'Industry', value: 'Travel & Tourism', icon: Globe2 },
    { label: 'Platform', value: 'Web, iOS & Android', icon: Smartphone },
    { label: 'Project', value: 'TourMeApp, Israel', icon: MapPin },
    { label: 'Timeline', value: 'Nov 2023 – Apr 2024', icon: Clock },
    {
      label: 'Focus',
      value: 'UX Strategy · Experience Architecture · Destination Discovery · Tour Booking · Content Management',
      icon: Layers,
      colSpan: true,
    },
  ];

  const userPersonas = [
    {
      id: 'curious-explorer',
      title: 'The Curious Explorer',
      quote: 'Help me understand what makes this place special.',
      role: 'Virtual Traveler',
      icon: Compass,
      needs: [
        'Rich visuals and high-fidelity media without needing physical presence',
        'Accessible historical and cultural context woven directly into views',
        'Intuitive ways to discover hidden gems before planning an itinerary',
      ],
      detail:
        'Seeks authentic understanding and emotional resonance from destinations, prioritizing narrative depth over dry geographic statistics.',
    },
    {
      id: 'experience-seeker',
      title: 'The Experience Seeker',
      quote: 'Help me find an experience worth taking.',
      role: 'Prospective Visitor',
      icon: Calendar,
      needs: [
        'Clear, transparent tour schedules, inclusions, and difficulty levels',
        'Uninterrupted confidence moving from virtual discovery to booking',
        'Convenient real-time chat and call communication with local providers',
      ],
      detail:
        'Focuses on actionable decision-making, looking for verified local guides and seamless transitions between interest and reservation.',
    },
    {
      id: 'content-administrator',
      title: 'The Content Administrator',
      quote: 'Help me keep the experience relevant and accurate.',
      role: 'Platform Operator',
      icon: Settings,
      needs: [
        'Organized, intuitive CMS to update destination stories and media',
        'Centralized dashboard to oversee visitor engagement and inquiries',
        'Fast operational tools to manage tour listings without dev bottlenecks',
      ],
      detail:
        'Ensures the platform remains a living ecosystem where fresh cultural narratives and partner offerings can be published effortlessly.',
    },
  ];

  const strategyPrinciples = [
    {
      num: '01',
      title: 'Lead with discovery',
      description:
        'Make destinations compelling and easy to explore through visually engaging content, capturing attention naturally through cinematic photography and video previews.',
    },
    {
      num: '02',
      title: 'Make information meaningful',
      description:
        'Connect imagery and media with historical and cultural context rather than presenting isolated, disconnected pieces of information.',
    },
    {
      num: '03',
      title: 'Reduce distance between interest and action',
      description:
        'Bring exploration, tour discovery, booking, and communication into one connected flow, eliminating awkward jumps between disparate tools.',
    },
    {
      num: '04',
      title: 'Design for the people behind the platform',
      description:
        'Give administrators practical tools to maintain content easily so the experience stays accurate, vibrant, and sustainable over time.',
    },
  ];

  const architectureStages = [
    {
      stage: 'Discover',
      tagline: 'Visual destination content',
      userGoal: 'Find a destination worth exploring',
      capability: 'Curated editorial collections, aerial imagery, and trending highlights',
      indicator: '01 / 05',
    },
    {
      stage: 'Explore',
      tagline: 'Interactive maps, imagery, and videos',
      userGoal: 'Understand where it is and what it offers',
      capability: 'Interactive 3D geographic maps, walking radius filters, and rich media reels',
      indicator: '02 / 05',
    },
    {
      stage: 'Understand',
      tagline: 'Historical and cultural information',
      userGoal: 'Learn the significance of the destination',
      capability: 'Contextual storytelling, timeline narratives, and architectural notes',
      indicator: '03 / 05',
    },
    {
      stage: 'Connect',
      tagline: 'Tour booking, chat, and call functionality',
      userGoal: 'Find and arrange a local experience',
      capability: 'In-app provider messaging, direct call buttons, and instant slot reservations',
      indicator: '04 / 05',
    },
    {
      stage: 'Engage',
      tagline: 'Traveler discussion forum',
      userGoal: 'Share experiences with others',
      capability: 'Community traveler threads, local tips exchange, and post-trip reviews',
      indicator: '05 / 05',
    },
  ];

  const designDecisions = [
    {
      id: 'discovery',
      number: '01',
      title: 'Discovery',
      subtitle: 'Let the destination speak first',
      opportunity:
        'Destination discovery should spark curiosity before asking the user to make a decision.',
      approach:
        'Use destination imagery, videos, and map-based exploration to introduce places visually, supported by concise information that helps users decide where to explore next.',
      whyItMatters:
        'Visual content creates the initial connection. Clear contextual information gives users a reason to continue.',
      visualConcept: 'Destination discovery feed with unified media hero and spatial map overlays',
    },
    {
      id: 'storytelling',
      number: '02',
      title: 'Storytelling',
      subtitle: 'Turn information into understanding',
      opportunity:
        'Historical destinations have stories that cannot be conveyed through photographs alone.',
      approach:
        'Bring together historical descriptions, multimedia, and geographic context into a coherent destination experience. Rather than making users switch between separate sources, the destination becomes a single point of exploration.',
      whyItMatters:
        'The experience moves beyond showing users where a destination is and starts communicating what makes it meaningful.',
      visualConcept: 'Integrated narrative card uniting archaeological history and modern visitor guides',
    },
    {
      id: 'booking',
      number: '03',
      title: 'Booking',
      subtitle: 'Make the next step feel natural',
      opportunity:
        'A user who discovers an interesting experience should not have to start the journey again to act on that interest.',
      approach:
        'Connect destination discovery with tour booking and direct communication through integrated chat and call capabilities. Preserve contextual state as the user transitions from exploration toward inquiry.',
      whyItMatters:
        'A connected experience reduces friction and creates clear, confident paths between curiosity and action.',
      visualConcept: 'In-context tour drawer with instant provider inquiry and booking flow',
    },
    {
      id: 'community',
      number: '04',
      title: 'Community',
      subtitle: 'Extend the experience beyond a single visit',
      opportunity:
        'Travel experiences gain meaning through stories and shared perspectives.',
      approach:
        'Use the platform discussion forum to create opportunities for travelers to exchange experiences, ask questions, and connect with one another.',
      whyItMatters:
        'Community adds a lasting social dimension to exploration, creating reasons to engage beyond viewing a single destination.',
      visualConcept: 'Thematic community forum attached directly to historic locations and trail routes',
    },
    {
      id: 'administration',
      number: '05',
      title: 'Administration',
      subtitle: 'Design the experience behind the experience',
      opportunity:
        'A user-facing product is only as useful as the content and operations supporting it.',
      approach:
        'Provide an administrative portal that enables the TourMeApp team to control the application, manage media assets, oversee tour listings, and handle back-office operations efficiently.',
      whyItMatters:
        'Better operational tools contribute to a consistent, maintainable, and continuously updated experience for end users.',
      visualConcept: 'Comprehensive multi-tenant admin portal for destination curation and booking ops',
    },
  ];

  const constraintsList = [
    {
      title: 'Continuity vs. Innovation',
      body: 'New experiences and visual redesigns had to account for established user expectations without causing disorientation for active travelers.',
    },
    {
      title: 'Richness vs. Simplicity',
      body: 'Deep immersive content, historical narratives, and multimedia assets required a disciplined typographic hierarchy so exploration feels light and uncluttered.',
    },
    {
      title: 'User Experience vs. Operational Needs',
      body: 'The consumer application and its supporting administrative workflows had to be engineered in tandem, ensuring updates made in the back-office reflect instantly in the app.',
    },
  ];

  const metricsFramework = [
    { objective: 'Make destinations easier to discover', measure: 'Destination discovery task-success rate' },
    { objective: 'Encourage meaningful exploration', measure: 'Destination engagement depth and completion' },
    { objective: 'Connect discovery with booking', measure: 'Tour inquiry and reservation conversion rate' },
    { objective: 'Improve communication', measure: 'Successful contact initiation rate via chat or call' },
    { objective: 'Support repeat engagement', measure: 'Returning visitor frequency and community participation' },
    { objective: 'Simplify content operations', measure: 'Time required for admins to publish or update content' },
  ];

  return (
    <article className="space-y-16">
      {/* ===============================================================
          CASE STUDY HERO BANNER & PROJECT SPECIFICATIONS
      =============================================================== */}
      <header className="space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-[11px] font-medium tracking-wide uppercase bg-amber-500/10 text-amber-500 border border-amber-500/20">
            <Sparkles className="w-3 h-3" />
            <span>Virtual Tourism & Experience Architecture</span>
          </div>

          <h1 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.02em] leading-tight">
            TourMeApp
          </h1>
          <p className="text-[17px] sm:text-[19px] font-medium tracking-[-0.01em] text-amber-500/90 leading-snug">
            Bringing distant places closer, one story at a time.
          </p>
        </div>

        <p className={`text-[15px] sm:text-[16px] ${mutedText} leading-relaxed`}>
          Reimagining virtual tourism through immersive discovery, meaningful storytelling, and seamless connections with local experiences.
        </p>

        {/* Specifications Grid */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 sm:p-5 rounded-2xl border ${cardBg}`}>
          {specs.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={`flex items-start gap-3 p-2.5 rounded-xl transition-colors ${
                  item.colSpan ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500 shrink-0 mt-0.5">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="space-y-0.5 min-w-0">
                  <div className={`text-[11.5px] uppercase tracking-wider font-semibold ${subtleText}`}>
                    {item.label}
                  </div>
                  <div className={`text-[13.5px] font-medium leading-snug ${highlightText}`}>
                    {item.value}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </header>

      {/* ===============================================================
          01. THE OVERVIEW
      =============================================================== */}
      <section id="topic-overview" className="scroll-mt-16 space-y-5">
        <div className="flex items-center gap-4 overflow-hidden">
          <h2 className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}>
            01. The Overview
          </h2>
          <div className={`h-px flex-1 origin-left ${dividerLineClass}`} />
        </div>

        <div className="space-y-4">
          <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.015em]">
            Travel begins long before the journey.
          </h3>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            A destination is more than a location on a map. It is a collection of stories, cultures, histories, and experiences waiting to be discovered.
          </p>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            TourMeApp is a virtual tourism platform designed to make Israel’s historical and cultural destinations accessible through engaging digital experiences. The project involved substantially rebuilding an existing application and developing an administrative platform to support content management and operations.
          </p>

          <div className={`p-5 rounded-2xl border ${cardBg} space-y-3`}>
            <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-amber-500">
              <Compass className="w-3.5 h-3.5" />
              <span>Core Project Ambition</span>
            </div>
            <p className={`text-[14.5px] ${highlightText} leading-relaxed`}>
              The ambition extended beyond presenting tourist destinations. It was to create a connected experience where people could{' '}
              <span className="font-semibold text-amber-400">discover a place</span>,{' '}
              <span className="font-semibold text-amber-400">understand its significance</span>,{' '}
              <span className="font-semibold text-amber-400">experience it virtually</span>, and{' '}
              <span className="font-semibold text-amber-400">take the next step toward exploration</span>.
            </p>
            <p className={`text-[13px] ${subtleText} pt-1 border-t ${dividerLineClass}`}>
              The key challenge was delivering that transformation without interrupting the experience for existing users.
            </p>
          </div>
        </div>
      </section>

      {/* ===============================================================
          02. THE CHALLENGE
      =============================================================== */}
      <section id="topic-challenge" className="scroll-mt-16 space-y-5">
        <div className="flex items-center gap-4 overflow-hidden">
          <h2 className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}>
            02. The Challenge
          </h2>
          <div className={`h-px flex-1 origin-left ${dividerLineClass}`} />
        </div>

        <div className="space-y-4">
          <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.015em]">
            Rich destinations. Disconnected experiences.
          </h3>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            Exploring a destination digitally involves several different needs: understanding its history, visualizing its surroundings, finding relevant experiences, and connecting with tour providers. When these activities are disconnected, exploring can become more complicated than it needs to be.
          </p>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            For TourMeApp, the product challenge centered on three primary areas:
          </p>

          {/* 3 Challenge Pillars */}
          <div className="grid grid-cols-1 gap-3.5 pt-1">
            <div className={`p-4 sm:p-5 rounded-2xl border ${cardBg} space-y-1.5`}>
              <div className="flex items-center gap-2 text-[14.5px] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <h4 className={highlightText}>Discovery without context</h4>
              </div>
              <p className={`text-[13.5px] ${mutedText} leading-relaxed pl-3.5`}>
                Images and destination names can capture attention, but they do not always explain why a place matters. The platform needed to combine visual discovery with meaningful cultural and historical information.
              </p>
            </div>

            <div className={`p-4 sm:p-5 rounded-2xl border ${cardBg} space-y-1.5`}>
              <div className="flex items-center gap-2 text-[14.5px] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <h4 className={highlightText}>Interest without a clear next step</h4>
              </div>
              <p className={`text-[13.5px] ${mutedText} leading-relaxed pl-3.5`}>
                Discovering a compelling destination is only the beginning. The experience also needed to help users move naturally toward tour booking and direct communication.
              </p>
            </div>

            <div className={`p-4 sm:p-5 rounded-2xl border ${cardBg} space-y-1.5`}>
              <div className="flex items-center gap-2 text-[14.5px] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <h4 className={highlightText}>Content without operational simplicity</h4>
              </div>
              <p className={`text-[13.5px] ${mutedText} leading-relaxed pl-3.5`}>
                An immersive platform depends on accurate, engaging, regularly updated content. Maintaining that content needed to be manageable for the people running the platform.
              </p>
            </div>
          </div>

          {/* Central Design Question Callout */}
          <div className="p-5 sm:p-6 rounded-2xl bg-amber-500/[0.07] border border-amber-500/20 space-y-2">
            <div className="text-[11.5px] uppercase tracking-wider font-semibold text-amber-500">
              The Central Design Question
            </div>
            <p className={`text-[15px] sm:text-[16.5px] font-medium leading-snug ${highlightText}`}>
              How might we make exploring unfamiliar destinations feel as intuitive, engaging, and connected as experiencing them in person?
            </p>
          </div>
        </div>
      </section>

      {/* ===============================================================
          03. DEFINING THE EXPERIENCE
      =============================================================== */}
      <section id="topic-defining-experience" className="scroll-mt-16 space-y-5">
        <div className="flex items-center gap-4 overflow-hidden">
          <h2 className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}>
            03. Defining the Experience
          </h2>
          <div className={`h-px flex-1 origin-left ${dividerLineClass}`} />
        </div>

        <div className="space-y-4">
          <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.015em]">
            Three needs. One connected ecosystem.
          </h3>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            Based on the product’s documented scope, the experience can be understood through three primary user needs.
          </p>

          {/* Interactive Persona Tabs */}
          <div className="flex flex-wrap gap-2 pt-1">
            {userPersonas.map((persona, idx) => (
              <button
                key={persona.id}
                type="button"
                onClick={() => setActivePersona(idx)}
                className={`px-3 py-1.5 rounded-lg text-[13px] transition-all cursor-pointer ${
                  activePersona === idx ? activePillBg : pillBg
                }`}
              >
                {persona.title}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {(() => {
              const p = userPersonas[activePersona];
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className={`p-5 sm:p-6 rounded-2xl border ${cardBg} space-y-4`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className={`text-[15px] font-medium ${highlightText}`}>
                          {p.title}
                        </div>
                        <div className={`text-[12px] ${subtleText}`}>{p.role}</div>
                      </div>
                    </div>
                  </div>

                  {/* Quote */}
                  <blockquote className="p-3.5 rounded-xl bg-amber-500/[0.05] border-l-2 border-amber-500 italic text-[14px] text-amber-400 font-serif">
                    “{p.quote}”
                  </blockquote>

                  <div className="space-y-2 pt-1">
                    <div className={`text-[12px] font-semibold uppercase tracking-wider ${subtleText}`}>
                      Key Needs
                    </div>
                    <ul className="space-y-2">
                      {p.needs.map((need) => (
                        <li key={need} className="flex items-start gap-2.5 text-[13.5px]">
                          <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                          <span className={mutedText}>{need}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className={`text-[12.5px] ${subtleText} pt-2 border-t ${dividerLineClass}`}>
                    {p.detail}
                  </p>
                </motion.div>
              );
            })()}
          </AnimatePresence>

          <p className={`text-[12px] italic ${subtleText}`}>
            Note: These are reconstructed user needs based on documented product requirements, rather than validated personas from published user interviews.
          </p>
        </div>
      </section>

      {/* ===============================================================
          04. THE PRODUCT STRATEGY
      =============================================================== */}
      <section id="topic-product-strategy" className="scroll-mt-16 space-y-5">
        <div className="flex items-center gap-4 overflow-hidden">
          <h2 className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}>
            04. The Product Strategy
          </h2>
          <div className={`h-px flex-1 origin-left ${dividerLineClass}`} />
        </div>

        <div className="space-y-4">
          <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.015em]">
            From browsing destinations to building connections.
          </h3>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            The experience is organized around four core principles designed to transform passive destination browsing into purposeful engagement.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {strategyPrinciples.map((principle) => (
              <div
                key={principle.num}
                className={`p-4 sm:p-5 rounded-2xl border ${cardBg} space-y-2 flex flex-col justify-between`}
              >
                <div className="space-y-2">
                  <div className="text-[12px] font-mono font-semibold text-amber-500">
                    {principle.num}
                  </div>
                  <h4 className={`text-[14.5px] font-medium leading-snug ${highlightText}`}>
                    {principle.title}
                  </h4>
                  <p className={`text-[13px] ${mutedText} leading-relaxed`}>
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Guiding Idea Statement */}
          <div className={`p-5 rounded-2xl border ${cardBg} text-center space-y-1.5`}>
            <div className={`text-[11.5px] uppercase tracking-wider font-semibold ${subtleText}`}>
              The Guiding Idea
            </div>
            <p className={`text-[15px] sm:text-[16px] font-medium text-amber-400 leading-snug`}>
              Every interaction should either deepen someone’s understanding of a place or help them move confidently toward their next action.
            </p>
          </div>
        </div>
      </section>

      {/* ===============================================================
          05. EXPERIENCE ARCHITECTURE
      =============================================================== */}
      <section id="topic-experience-architecture" className="scroll-mt-16 space-y-5">
        <div className="flex items-center gap-4 overflow-hidden">
          <h2 className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}>
            05. Experience Architecture
          </h2>
          <div className={`h-px flex-1 origin-left ${dividerLineClass}`} />
        </div>

        <div className="space-y-4">
          <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.015em]">
            Creating a natural journey from curiosity to connection.
          </h3>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            The documented features suggest a core experience built around five connected stages:
          </p>

          {/* Flow Stepper Bar */}
          <div className={`p-3 rounded-xl border ${cardBg} flex items-center justify-between text-[12px] sm:text-[13px] font-medium overflow-x-auto no-scrollbar gap-1`}>
            {architectureStages.map((stageItem, idx) => (
              <React.Fragment key={stageItem.stage}>
                <button
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`px-2.5 py-1 rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    activeStage === idx
                      ? 'bg-amber-500 text-black font-semibold'
                      : `${subtleText} hover:${highlightText}`
                  }`}
                >
                  {stageItem.stage}
                </button>
                {idx < architectureStages.length - 1 && (
                  <ArrowRight className="w-3 h-3 text-white/20 shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Active Stage Highlight Card */}
          <div className={`p-5 rounded-2xl border ${cardBg} space-y-3`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                <h4 className={`text-[16px] font-medium ${highlightText}`}>
                  Stage {activeStage + 1}: {architectureStages[activeStage].stage}
                </h4>
              </div>
              <span className="text-[11.5px] font-mono text-amber-500">
                {architectureStages[activeStage].indicator}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="space-y-1">
                <div className={`text-[11px] uppercase tracking-wider font-semibold ${subtleText}`}>
                  User Goal
                </div>
                <p className={`text-[13.5px] ${highlightText} leading-snug`}>
                  {architectureStages[activeStage].userGoal}
                </p>
              </div>

              <div className="space-y-1">
                <div className={`text-[11px] uppercase tracking-wider font-semibold ${subtleText}`}>
                  Product Capability
                </div>
                <p className={`text-[13.5px] ${mutedText} leading-snug`}>
                  {architectureStages[activeStage].capability}
                </p>
              </div>
            </div>
          </div>

          {/* Architecture Mapping Table */}
          <div className={`rounded-2xl border ${cardBg} overflow-hidden`}>
            <div className="p-3.5 bg-white/[0.02] border-b border-inherit">
              <span className={`text-[11.5px] font-semibold uppercase tracking-wider ${subtleText}`}>
                Documented Journey Mapping
              </span>
            </div>
            <div className="divide-y divide-inherit">
              {architectureStages.map((row) => (
                <div
                  key={row.stage}
                  className="p-3.5 sm:p-4 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 text-[13px]"
                >
                  <div className="font-medium text-amber-400 sm:col-span-1 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    <span>{row.stage}</span>
                  </div>
                  <div className={`${highlightText} sm:col-span-1`}>{row.userGoal}</div>
                  <div className={`${mutedText} sm:col-span-1`}>{row.tagline}</div>
                </div>
              ))}
            </div>
          </div>

          <p className={`text-[13px] ${subtleText}`}>
            The central opportunity is to connect exploration with action without making the platform feel like a conventional booking catalogue.
          </p>
        </div>
      </section>

      {/* ===============================================================
          06. TRANSLATING STRATEGY INTO EXPERIENCE
      =============================================================== */}
      <section id="topic-strategy-to-experience" className="scroll-mt-16 space-y-5">
        <div className="flex items-center gap-4 overflow-hidden">
          <h2 className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}>
            06. Translating Strategy Into Experience
          </h2>
          <div className={`h-px flex-1 origin-left ${dividerLineClass}`} />
        </div>

        <div className="space-y-4">
          <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.015em]">
            Design decisions that make exploration more human.
          </h3>

          {/* Interactive Decision Selector */}
          <div className="flex flex-wrap gap-2 pt-1">
            {designDecisions.map((decision, idx) => (
              <button
                key={decision.id}
                type="button"
                onClick={() => setActiveDecision(idx)}
                className={`px-3 py-1.5 rounded-lg text-[13px] transition-all cursor-pointer ${
                  activeDecision === idx ? activePillBg : pillBg
                }`}
              >
                {decision.number}. {decision.title}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {(() => {
              const d = designDecisions[activeDecision];
              return (
                <motion.div
                  key={d.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className={`p-5 sm:p-6 rounded-2xl border ${cardBg} space-y-4`}
                >
                  <div className="space-y-1">
                    <span className="text-[12px] font-mono text-amber-500 font-semibold">
                      Decision {d.number}
                    </span>
                    <h4 className="text-[17px] sm:text-[18px] font-semibold leading-snug">
                      {d.title} — {d.subtitle}
                    </h4>
                  </div>

                  <div className="space-y-3 pt-1">
                    <div className="space-y-1">
                      <div className={`text-[11.5px] uppercase tracking-wider font-semibold text-amber-500`}>
                        The Opportunity
                      </div>
                      <p className={`text-[13.5px] ${highlightText} leading-relaxed`}>
                        {d.opportunity}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <div className={`text-[11.5px] uppercase tracking-wider font-semibold ${subtleText}`}>
                        The Experience Approach
                      </div>
                      <p className={`text-[13.5px] ${mutedText} leading-relaxed`}>
                        {d.approach}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <div className={`text-[11.5px] uppercase tracking-wider font-semibold ${subtleText}`}>
                        Why It Matters
                      </div>
                      <p className={`text-[13.5px] ${mutedText} leading-relaxed`}>
                        {d.whyItMatters}
                      </p>
                    </div>
                  </div>

                  <div className={`p-3.5 rounded-xl bg-white/[0.02] border border-inherit text-[12.5px] ${subtleText} flex items-center gap-2.5`}>
                    <Eye className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>Visual Concept: {d.visualConcept}</span>
                  </div>
                </motion.div>
              );
            })()}
          </AnimatePresence>
        </div>
      </section>

      {/* ===============================================================
          07. DESIGNING WITHIN REAL CONSTRAINTS
      =============================================================== */}
      <section id="topic-real-constraints" className="scroll-mt-16 space-y-5">
        <div className="flex items-center gap-4 overflow-hidden">
          <h2 className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}>
            07. Designing Within Real Constraints
          </h2>
          <div className={`h-px flex-1 origin-left ${dividerLineClass}`} />
        </div>

        <div className="space-y-4">
          <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.015em]">
            The challenge wasn’t just what to change. It was how to change it safely.
          </h3>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            Unlike a completely new product, TourMeApp already had an active application in use. The redevelopment therefore required balancing two competing priorities:
          </p>

          <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/[0.06] border border-amber-500/20 text-center">
            <span className="text-[15px] sm:text-[16px] font-medium text-amber-400">
              Transform the experience while preserving continuity.
            </span>
          </div>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            According to the client report, the application was rebuilt substantially over three distinct stages while the existing product remained fully operational. The updated version was introduced to app stores only after completion.
          </p>

          <div className="grid grid-cols-1 gap-3 pt-1">
            {constraintsList.map((item) => (
              <div key={item.title} className={`p-4 sm:p-5 rounded-2xl border ${cardBg} space-y-1.5`}>
                <div className="flex items-center gap-2 text-[14px] font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  <h4 className={highlightText}>{item.title}</h4>
                </div>
                <p className={`text-[13.5px] ${mutedText} leading-relaxed pl-3.5`}>
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <p className={`text-[13.5px] ${subtleText}`}>
            The staged approach provided a way to modernize the platform without requiring the existing application to be taken offline during development.
          </p>
        </div>
      </section>

      {/* ===============================================================
          08. THE OUTCOME
      =============================================================== */}
      <section id="topic-the-outcome" className="scroll-mt-16 space-y-5">
        <div className="flex items-center gap-4 overflow-hidden">
          <h2 className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}>
            08. The Outcome
          </h2>
          <div className={`h-px flex-1 origin-left ${dividerLineClass}`} />
        </div>

        <div className="space-y-4">
          <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.015em]">
            A more complete platform for digital exploration.
          </h3>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            The project delivered a substantially redeveloped application alongside a comprehensive administrative portal.
          </p>

          {/* Rating Badge Card */}
          <div className={`p-5 sm:p-6 rounded-2xl border ${cardBg} flex flex-col sm:flex-row items-center justify-between gap-4`}>
            <div className="space-y-1 text-center sm:text-left">
              <div className={`text-[12px] uppercase tracking-wider font-semibold ${subtleText}`}>
                Client Satisfaction Rating
              </div>
              <div className={`text-[14.5px] ${mutedText}`}>
                Verified client evaluation on delivery, collaboration, and responsiveness.
              </div>
            </div>

            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500 shrink-0">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <span className="font-mono font-bold text-[16px] text-amber-400 ml-1">5.0 / 5.0</span>
            </div>
          </div>

          {/* Documented Outcomes List */}
          <div className={`p-5 rounded-2xl border ${cardBg} space-y-3`}>
            <div className={`text-[12px] font-semibold uppercase tracking-wider ${subtleText}`}>
              Documented Deliverables & Milestones
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2.5 text-[13.5px]">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span className={highlightText}>
                  A redeveloped application released following a structured three-stage delivery process.
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-[13.5px]">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span className={highlightText}>
                  An administrative portal to support ongoing application and back-office management.
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-[13.5px]">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span className={highlightText}>
                  Continued zero-downtime operation of the existing product throughout development.
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-[13.5px]">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span className={highlightText}>
                  Positive client feedback on delivery speed, architectural clarity, and team collaboration.
                </span>
              </li>
            </ul>
          </div>

          {/* Transparent Measurement Caveat */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-inherit text-[12.5px] space-y-1">
            <span className={`font-semibold uppercase tracking-wider text-[11px] ${subtleText}`}>
              Measurement Transparency
            </span>
            <p className={mutedText}>
              Public materials do not provide verified usability-test metrics, conversion deltas, or measured task-completion times. In keeping with high UX integrity, these are not presented as hypothetical claims.
            </p>
          </div>
        </div>
      </section>

      {/* ===============================================================
          09. MEASURING EXPERIENCE QUALITY
      =============================================================== */}
      <section id="topic-measuring-quality" className="scroll-mt-16 space-y-5">
        <div className="flex items-center gap-4 overflow-hidden">
          <h2 className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}>
            09. Measuring Experience Quality
          </h2>
          <div className={`h-px flex-1 origin-left ${dividerLineClass}`} />
        </div>

        <div className="space-y-4">
          <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.015em]">
            Success shouldn’t stop at launch.
          </h3>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            To evaluate how effectively the experience supports real users, the recommended next step is establishing a measurable UX framework:
          </p>

          <div className={`rounded-2xl border ${cardBg} overflow-hidden`}>
            <div className="p-3.5 bg-white/[0.02] border-b border-inherit grid grid-cols-2 text-[11.5px] font-semibold uppercase tracking-wider">
              <span className={subtleText}>Experience Objective</span>
              <span className={subtleText}>Suggested Measure</span>
            </div>
            <div className="divide-y divide-inherit">
              {metricsFramework.map((m) => (
                <div key={m.objective} className="p-3.5 sm:p-4 grid grid-cols-2 gap-3 text-[13px]">
                  <div className={`font-medium ${highlightText}`}>{m.objective}</div>
                  <div className={mutedText}>{m.measure}</div>
                </div>
              ))}
            </div>
          </div>

          <p className={`text-[12.5px] ${subtleText} leading-relaxed`}>
            Complementing product analytics with moderated usability testing will reveal whether users understand the experience, can complete key booking tasks effortlessly, and feel confident taking action.
          </p>
        </div>
      </section>

      {/* ===============================================================
          10. REFLECTION
      =============================================================== */}
      <section id="topic-reflection" className="scroll-mt-16 space-y-6">
        <div className="flex items-center gap-4 overflow-hidden">
          <h2 className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}>
            10. Reflection
          </h2>
          <div className={`h-px flex-1 origin-left ${dividerLineClass}`} />
        </div>

        <div className="space-y-4">
          <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.015em]">
            The most valuable experience isn’t always the most visually impressive one.
          </h3>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            TourMeApp illustrates an important product-design principle: immersive experiences need more than compelling media. They need structure, context, purposeful interactions, and the operational systems to support them.
          </p>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            The project’s defining challenge was not simply creating another tourism application. It was bringing together discovery, storytelling, booking, community, and administration while modernizing an existing product.
          </p>

          {/* Concluding Quote Banner */}
          <div className="p-6 sm:p-8 rounded-2xl bg-amber-500/[0.08] border border-amber-500/25 text-center space-y-3">
            <p className={`text-[16px] sm:text-[18px] font-medium ${highlightText} leading-relaxed`}>
              “Because the goal isn’t simply to show people more places. It’s to help them feel closer to the places that matter.”
            </p>
            <div className="pt-2 flex items-center justify-center gap-2 text-[13px] font-medium text-amber-400">
              <Compass className="w-4 h-4" />
              <span>TourMeApp — Discover the place. Experience the story.</span>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
};
