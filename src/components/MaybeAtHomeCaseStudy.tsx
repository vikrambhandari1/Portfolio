import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Home,
  Compass,
  MapPin,
  Search,
  MessageSquare,
  Calendar,
  Layers,
  Key,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  User,
  Building2,
  Briefcase,
  HelpCircle,
  Clock,
  Eye,
  Sliders,
  Maximize2,
  Heart,
  Scale,
  Smile,
} from 'lucide-react';

export interface MaybeAtHomeTopic {
  id: string;
  title: string;
}

export const MAYBE_AT_HOME_TOPICS: MaybeAtHomeTopic[] = [
  { id: 'big-picture', title: 'The Big Picture' },
  { id: 'the-problem', title: 'Understanding the Problem' },
  { id: 'user-needs', title: 'Understanding User Needs' },
  { id: 'reframing', title: 'Reframing the Experience' },
  { id: 'experience-strategy', title: 'Experience Strategy' },
  { id: 'core-experience', title: 'Designing the Core Experience' },
  { id: 'architecture', title: 'Information Architecture' },
  { id: 'designing-for-confidence', title: 'Designing for Confidence' },
  { id: 'balancing-needs', title: 'Balancing User & Business Needs' },
  { id: 'outcomes', title: 'The Outcome' },
  { id: 'evaluation', title: 'Evaluating Success' },
  { id: 'explore-next', title: 'What to Explore Next' },
  { id: 'reflection', title: 'Reflection' },
];

interface MaybeAtHomeCaseStudyProps {
  theme: 'dark' | 'light';
}

export const MaybeAtHomeCaseStudy: React.FC<MaybeAtHomeCaseStudyProps> = ({ theme }) => {
  const isDark = theme === 'dark';
  const [activeArchetype, setActiveArchetype] = useState<number>(0);
  const [activeExperience, setActiveExperience] = useState<number>(0);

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
    { label: 'Industry', value: 'Real Estate / PropTech', icon: Building2 },
    { label: 'Experience', value: 'Web & Mobile Ecosystem', icon: Layers },
    { label: 'Market', value: 'France, with European Ambition', icon: MapPin },
    { label: 'Timeline', value: 'Product Strategy & Redesign', icon: Clock },
    {
      label: 'Focus',
      value: 'Product Experience · UX Strategy · Information Architecture · Property Discovery · Multi-Sided Platforms',
      icon: Sparkles,
      colSpan: true,
    },
  ];

  const userArchetypes = [
    {
      id: 'buyer',
      title: 'The Homebuyer',
      role: 'Prospective Resident',
      quote: 'I do not just want to see a house. I want to know if I can see myself living there.',
      challenge: 'Persistent uncertainty and anxiety about whether a space truly matches their everyday life.',
      needs: [
        'Explore homes visually, practically, and neighborhood-wise before visiting',
        'Compare multiple properties side-by-side without losing contextual detail',
        'Experience a potential home through trial stays before committing to purchase',
      ],
      approach:
        'Supports unhurried exploration, transparent property parameters, and direct communication without pressuring buyers into hasty commitments.',
      icon: User,
    },
    {
      id: 'seller',
      title: 'The Homeowner',
      role: 'Property Owner',
      quote: 'I want the right buyer to understand what makes my property valuable.',
      challenge: 'Connecting with genuinely committed buyers while managing scheduling and expectations.',
      needs: [
        'Present property assets, unique architectural details, and local highlights clearly',
        'Receive qualified, serious inquiries rather than casual window-shoppers',
        'Maintain visibility into scheduled viewings and trial experiences',
      ],
      approach:
        'Provides organized communication channels, verified visit workflows, and transparent buyer interest tracking.',
      icon: Home,
    },
    {
      id: 'agent',
      title: 'The Real Estate Professional',
      role: 'Licensed Agent / Broker',
      quote: 'I need to help clients make progress without losing conversations along the way.',
      challenge: 'Managing multiple listings, prospective buyers, and viewings without dropped leads.',
      needs: [
        'Centralized operational workspace connecting properties, clients, and chats',
        'Friction-free visit scheduling with automated notifications and reminders',
        'Actionable lead status indicators prioritizing high-intent inquiries',
      ],
      approach:
        'Reduces administrative overhead by surfacing high-priority tasks and keeping conversational context tied directly to property records.',
      icon: Briefcase,
    },
  ];

  const coreExperiences = [
    {
      id: 'finding',
      number: '01',
      title: 'Finding a place worth exploring',
      subtitle: 'From endless browsing to relevant discovery',
      challenge: 'A rigid search experience creates friction for buyers who know their exact street as well as those seeking a lifestyle on a budget.',
      solution: 'Multi-modal entry points: geographic map searches, property categories, budget filters, natural-language search, and multilingual voice recognition (French, English, German, Spanish).',
      intended: 'A buyer expresses what they are looking for, discovers relevant options, and refines them without repeatedly starting over.',
    },
    {
      id: 'understanding',
      number: '02',
      title: 'Understanding a home before visiting',
      subtitle: 'From browsing photographs to building a clearer picture',
      challenge: 'Attractive photos often conceal practical realities—morning light, bedroom acoustics, and everyday room flow.',
      solution: 'Tri-perspective listing hierarchy: Visual understanding (look and feel), Practical understanding (space, budget, layout), and Location understanding (neighborhood lifestyle).',
      intended: 'A property becomes progressively easier to understand as users scroll, with critical parameters accessible before booking a visit.',
    },
    {
      id: 'comparing',
      number: '03',
      title: 'Comparing possibilities without losing context',
      subtitle: 'From keeping everything in mind to thoughtful comparisons',
      challenge: 'Buyers view dozens of listings across weeks, frequently forgetting distinguishing nuances and trade-offs.',
      solution: 'Persistent saved searches, curated shortlists, and contextual side-by-side comparison tables focused on user priorities.',
      intended: 'Users spend less cognitive effort memorizing specs and more attention evaluating which home best fulfills their needs.',
    },
    {
      id: 'conversation',
      number: '04',
      title: 'Moving from interest to a real conversation',
      subtitle: 'From unanswered inquiries to clearer next steps',
      challenge: 'Delayed responses and fragmented emails create uncertainty about whether an inquiry was received or what follows.',
      solution: 'Direct integrated messaging, visit scheduling, and push notifications with persistent property context attached to each conversation thread.',
      intended: 'Moving from discovery to an inquiry feels like continuing the same journey, not starting an awkward external workflow.',
    },
    {
      id: 'real-world',
      number: '05',
      title: 'Bringing the real world into the decision',
      subtitle: 'From imagining life in a home to experiencing it',
      challenge: 'Traditional 15-minute open houses cannot answer whether a buyer can truly imagine everyday life in a property.',
      solution: 'The Live Before You Buy program: coordinated trial stays that allow vetted buyers to test-drive a property before closing.',
      intended: 'The digital interface prepares the buyer with clear conditions, checklists, and next steps for their physical trial stay.',
    },
    {
      id: 'operational',
      number: '06',
      title: 'Supporting the people making it possible',
      subtitle: 'From disconnected inquiries to organized relationships',
      challenge: 'Agents and sellers juggle manual follow-ups, fragmented phone calls, and scattered visit logs.',
      solution: 'A unified professional dashboard connecting each listing, buyer profile, dialogue history, and visit milestone in one view.',
      intended: 'Professionals have immediate visibility into who is interested, what occurred, and what action is required to advance.',
    },
  ];

  const architectureMatrix = [
    {
      role: 'Buyer',
      objective: 'Find and evaluate a home',
      emphasis: 'Search, curated listings, saved shortlists, trial bookings, and direct chats',
    },
    {
      role: 'Seller',
      objective: 'Present and manage a property',
      emphasis: 'Listing management, verified buyer inquiries, calendar scheduling, and feedback',
    },
    {
      role: 'Agent',
      objective: 'Coordinate buyer and seller activity',
      emphasis: 'Multi-property oversight, client communication, follow-up queues, and lead pipelines',
    },
  ];

  const evaluationMatrix = [
    { objective: 'Help buyers find relevant homes', measure: 'Search-to-relevant-listing success rate' },
    { objective: 'Make evaluation easier', measure: 'Usability task success and property-detail comprehension' },
    { objective: 'Reduce communication friction', measure: 'Inquiry response velocity and thread completion rate' },
    { objective: 'Make viewing arrangements clearer', measure: 'Successful viewing-request and scheduling completion' },
    { objective: 'Increase decision confidence', measure: 'Post-viewing confidence ratings and qualitative buyer feedback' },
  ];

  const futureExploration = [
    {
      title: 'Make experience-first visibility prominent',
      description: 'Highlight the Live Before You Buy option immediately on listings with clear eligibility and stay guidelines.',
    },
    {
      title: 'Graceful zero-result recovery',
      description: 'Offer adjacent neighborhoods, alternative property types, and instant search alerts when queries return zero matches.',
    },
    {
      title: 'Clear guidance throughout trial stays',
      description: 'Provide an in-app companion checklist clarifying check-in logistics, house rules, and post-stay decision options.',
    },
    {
      title: 'Decision-making comparison tools',
      description: 'Empower buyers to weigh spatial pros/cons collaboratively with partners or co-buyers in real time.',
    },
  ];

  return (
    <article className="space-y-16">
      {/* ===============================================================
          CASE STUDY HERO BANNER & SPECIFICATIONS
      =============================================================== */}
      <header className="space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-[11px] font-medium tracking-wide uppercase bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
            <Sparkles className="w-3 h-3" />
            <span>Real Estate & PropTech Product Experience</span>
          </div>

          <h1 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.02em] leading-tight">
            MaybeAtHome
          </h1>
          <p className="text-[17px] sm:text-[19px] font-medium tracking-[-0.01em] text-emerald-500/90 leading-snug">
            What if you could live in a home before deciding it was yours?
          </p>
        </div>

        <p className={`text-[15px] sm:text-[16px] ${mutedText} leading-relaxed`}>
          Reimagining the home-buying journey through thoughtful discovery, real-life experiences, and confident decision-making across France and Europe.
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
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500 shrink-0 mt-0.5">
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
          01. THE BIG PICTURE
      =============================================================== */}
      <section id="topic-big-picture" className="scroll-mt-16 space-y-5">
        <div className="flex items-center gap-4 overflow-hidden">
          <h2 className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}>
            01. The Big Picture
          </h2>
          <div className={`h-px flex-1 origin-left ${dividerLineClass}`} />
        </div>

        <div className="space-y-4">
          <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.015em]">
            A home is more than a property. It is a life you are choosing.
          </h3>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            Buying a home is one of life’s most significant decisions. Yet the traditional process asks people to make that choice based on staged listing photographs, brief descriptions, and a handful of scheduled 15-minute visits.
          </p>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            You can see the rooms. You can measure the space. You can check the location. But can you imagine what it actually feels like to live there?
          </p>

          <div className={`p-5 rounded-2xl border ${cardBg} space-y-3`}>
            <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-emerald-500">
              <Key className="w-3.5 h-3.5" />
              <span>The Core Proposition</span>
            </div>
            <p className={`text-[15px] ${highlightText} leading-relaxed`}>
              Built around the philosophy of <span className="font-semibold text-emerald-400">Live Before You Buy</span>, MaybeAtHome connects buyers, sellers, and real estate professionals through a digital property experience that extends beyond conventional listings.
            </p>
            <p className={`text-[13.5px] ${mutedText} leading-relaxed pt-1 border-t ${dividerLineClass}`}>
              The platform unifies property discovery, detailed listings, neighborhood exploration, direct communication, viewing appointments, and physical trial stays—making buying a home feel less like a leap of faith and more like an informed, personal decision.
            </p>
          </div>
        </div>
      </section>

      {/* ===============================================================
          02. UNDERSTANDING THE PROBLEM
      =============================================================== */}
      <section id="topic-the-problem" className="scroll-mt-16 space-y-5">
        <div className="flex items-center gap-4 overflow-hidden">
          <h2 className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}>
            02. Understanding the Problem
          </h2>
          <div className={`h-px flex-1 origin-left ${dividerLineClass}`} />
        </div>

        <div className="space-y-4">
          <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.015em]">
            Finding a property is easy. Knowing it is right for you is harder.
          </h3>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            Property platforms have made finding homes convenient. People can browse hundreds of listings, compare square meters, and request visits from their screens. But access to more data does not automatically create greater confidence.
          </p>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            A photograph cannot communicate morning street noise outside a bedroom. A floor plan cannot convey how comfortable a living room feels at night. And a rushed viewing rarely captures the reality of everyday life.
          </p>

          {/* 4 Problem Pillars */}
          <div className="grid grid-cols-1 gap-3 pt-1">
            <div className={`p-4 sm:p-5 rounded-2xl border ${cardBg} space-y-1.5`}>
              <div className="flex items-center gap-2 text-[14px] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <h4 className={highlightText}>Problem 01 — Discovery creates information overload</h4>
              </div>
              <p className={`text-[13.5px] ${mutedText} leading-relaxed pl-3.5`}>
                Buyers face hundreds of properties with repetitive copy, inconsistent metrics, and competing noise. The challenge is helping people filter without losing sight of what truly matters to them.
              </p>
            </div>

            <div className={`p-4 sm:p-5 rounded-2xl border ${cardBg} space-y-1.5`}>
              <div className="flex items-center gap-2 text-[14px] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <h4 className={highlightText}>Problem 02 — Listings do not answer every question</h4>
              </div>
              <p className={`text-[13.5px] ${mutedText} leading-relaxed pl-3.5`}>
                Dimensions, amenities, and staged photos reveal only a fraction of a home’s daily reality. The challenge is connecting practical specs with genuine lived experience.
              </p>
            </div>

            <div className={`p-4 sm:p-5 rounded-2xl border ${cardBg} space-y-1.5`}>
              <div className="flex items-center gap-2 text-[14px] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <h4 className={highlightText}>Problem 03 — Interest disappears between interactions</h4>
              </div>
              <p className={`text-[13.5px] ${mutedText} leading-relaxed pl-3.5`}>
                Missed follow-ups, delayed agent responses, and disconnected email threads create ambiguity about whether an inquiry was acknowledged or what steps follow.
              </p>
            </div>

            <div className={`p-4 sm:p-5 rounded-2xl border ${cardBg} space-y-1.5`}>
              <div className="flex items-center gap-2 text-[14px] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <h4 className={highlightText}>Problem 04 — One platform must serve different stakeholders</h4>
              </div>
              <p className={`text-[13.5px] ${mutedText} leading-relaxed pl-3.5`}>
                Buyers want confidence. Sellers want serious intent. Agents want organized pipelines. The product must balance these divergent motivations without introducing clutter.
              </p>
            </div>
          </div>

          {/* Central Problem Callout */}
          <div className="p-5 sm:p-6 rounded-2xl bg-emerald-500/[0.07] border border-emerald-500/20 space-y-2">
            <div className="text-[11.5px] uppercase tracking-wider font-semibold text-emerald-500">
              The Core UX Problem
            </div>
            <p className={`text-[15px] sm:text-[16.5px] font-medium leading-snug ${highlightText}`}>
              How might we help people move from finding a property they like to feeling confident that it is the right place to call home?
            </p>
          </div>
        </div>
      </section>

      {/* ===============================================================
          03. UNDERSTANDING USER NEEDS
      =============================================================== */}
      <section id="topic-user-needs" className="scroll-mt-16 space-y-5">
        <div className="flex items-center gap-4 overflow-hidden">
          <h2 className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}>
            03. Understanding User Needs
          </h2>
          <div className={`h-px flex-1 origin-left ${dividerLineClass}`} />
        </div>

        <div className="space-y-4">
          <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.015em]">
            Different people. Different motivations. One shared journey.
          </h3>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            The platform brings together three primary audiences. The experience adapts to their immediate goals while maintaining unified property context across the ecosystem.
          </p>

          {/* Archetype Selector Tabs */}
          <div className="flex flex-wrap gap-2 pt-1">
            {userArchetypes.map((archetype, idx) => (
              <button
                key={archetype.id}
                type="button"
                onClick={() => setActiveArchetype(idx)}
                className={`px-3 py-1.5 rounded-lg text-[13px] transition-all cursor-pointer ${
                  activeArchetype === idx ? activePillBg : pillBg
                }`}
              >
                {archetype.title}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {(() => {
              const a = userArchetypes[activeArchetype];
              const Icon = a.icon;
              return (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className={`p-5 sm:p-6 rounded-2xl border ${cardBg} space-y-4`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className={`text-[16px] font-semibold ${highlightText}`}>
                        {a.title}
                      </h4>
                      <p className={`text-[12px] ${subtleText}`}>{a.role}</p>
                    </div>
                  </div>

                  <blockquote className="p-3.5 rounded-xl bg-emerald-500/[0.05] border-l-2 border-emerald-500 italic text-[14px] text-emerald-400 font-serif">
                    “{a.quote}”
                  </blockquote>

                  <div className="space-y-2 pt-1">
                    <div className={`text-[11.5px] uppercase tracking-wider font-semibold ${subtleText}`}>
                      Primary Needs
                    </div>
                    <ul className="space-y-2">
                      {a.needs.map((need) => (
                        <li key={need} className="flex items-start gap-2.5 text-[13.5px]">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span className={mutedText}>{need}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={`pt-3 border-t ${dividerLineClass} text-[13px] space-y-1`}>
                    <span className={`text-[11px] uppercase tracking-wider font-semibold text-emerald-500`}>
                      UX Approach
                    </span>
                    <p className={mutedText}>{a.approach}</p>
                  </div>
                </motion.div>
              );
            })()}
          </AnimatePresence>

          <div className={`p-4 rounded-xl border ${cardBg} text-center space-y-1`}>
            <div className={`text-[11px] uppercase tracking-wider font-semibold ${subtleText}`}>
              The Shared Common Need
            </div>
            <p className={`text-[14px] font-medium text-emerald-400`}>
              Clarity, transparency, timely communication, and confidence in the next step.
            </p>
          </div>
        </div>
      </section>

      {/* ===============================================================
          04. REFRAMING THE EXPERIENCE
      =============================================================== */}
      <section id="topic-reframing" className="scroll-mt-16 space-y-5">
        <div className="flex items-center gap-4 overflow-hidden">
          <h2 className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}>
            04. Reframing the Experience
          </h2>
          <div className={`h-px flex-1 origin-left ${dividerLineClass}`} />
        </div>

        <div className="space-y-4">
          <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.015em]">
            From a property-search tool to a decision-making companion.
          </h3>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            The strongest product opportunity was not simply to show more properties. It was to make each milestone of the journey more meaningful.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className={`p-4 sm:p-5 rounded-2xl border ${cardBg} space-y-2 opacity-80`}>
              <div className={`text-[11.5px] uppercase tracking-wider font-semibold ${subtleText}`}>
                Traditional Journey
              </div>
              <div className={`text-[13.5px] font-medium font-mono ${highlightText}`}>
                Search → Browse → View → Contact
              </div>
              <p className={`text-[12.5px] ${mutedText}`}>
                Transactional, photo-dependent browsing with abrupt handoffs to external messaging.
              </p>
            </div>

            <div className={`p-4 sm:p-5 rounded-2xl bg-emerald-500/[0.06] border border-emerald-500/25 space-y-2`}>
              <div className="text-[11.5px] uppercase tracking-wider font-semibold text-emerald-500">
                MaybeAtHome Journey
              </div>
              <div className={`text-[13.5px] font-medium font-mono text-emerald-400`}>
                Discover → Understand → Visit → Experience → Decide
              </div>
              <p className={`text-[12.5px] ${mutedText}`}>
                Experience-led, providing contextual data, trial stays, and unhurried evaluation.
              </p>
            </div>
          </div>

          <div className={`p-5 rounded-2xl border ${cardBg} text-center space-y-1.5`}>
            <div className={`text-[11.5px] uppercase tracking-wider font-semibold ${subtleText}`}>
              The Guiding UX Principle
            </div>
            <p className={`text-[15px] sm:text-[16.5px] font-medium text-emerald-400 leading-snug`}>
              Do not just help people find a home. Help them decide whether it feels like home.
            </p>
          </div>
        </div>
      </section>

      {/* ===============================================================
          05. EXPERIENCE STRATEGY
      =============================================================== */}
      <section id="topic-experience-strategy" className="scroll-mt-16 space-y-5">
        <div className="flex items-center gap-4 overflow-hidden">
          <h2 className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}>
            05. Experience Strategy
          </h2>
          <div className={`h-px flex-1 origin-left ${dividerLineClass}`} />
        </div>

        <div className="space-y-4">
          <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.015em]">
            Four principles shaping a more human home-buying journey.
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className={`p-4 sm:p-5 rounded-2xl border ${cardBg} space-y-2`}>
              <span className="text-[12px] font-mono font-semibold text-emerald-500">01</span>
              <h4 className={`text-[14.5px] font-medium ${highlightText}`}>
                Make discovery feel effortless
              </h4>
              <p className={`text-[13px] ${mutedText} leading-relaxed`}>
                Start with what users know—location, budget, lifestyle, and preferences—rather than forcing them to master complex database query syntax.
              </p>
            </div>

            <div className={`p-4 sm:p-5 rounded-2xl border ${cardBg} space-y-2`}>
              <span className="text-[12px] font-mono font-semibold text-emerald-500">02</span>
              <h4 className={`text-[14.5px] font-medium ${highlightText}`}>
                Replace information overload with clarity
              </h4>
              <p className={`text-[13px] ${mutedText} leading-relaxed`}>
                Prioritize details that directly shape living decisions. Make dimensions, room layouts, and monthly operating costs easy to scan and evaluate.
              </p>
            </div>

            <div className={`p-4 sm:p-5 rounded-2xl border ${cardBg} space-y-2`}>
              <span className="text-[12px] font-mono font-semibold text-emerald-500">03</span>
              <h4 className={`text-[14.5px] font-medium ${highlightText}`}>
                Build confidence through transparency
              </h4>
              <p className={`text-[13px] ${mutedText} leading-relaxed`}>
                Provide clear expectations about what happens after an inquiry, what trial stay options entail, and transparent scheduling terms.
              </p>
            </div>

            <div className={`p-4 sm:p-5 rounded-2xl border ${cardBg} space-y-2`}>
              <span className="text-[12px] font-mono font-semibold text-emerald-500">04</span>
              <h4 className={`text-[14.5px] font-medium ${highlightText}`}>
                Keep the journey connected
              </h4>
              <p className={`text-[13px] ${mutedText} leading-relaxed`}>
                Unify search, listing evaluations, in-app chat, and physical visit scheduling into a continuous thread with zero lost context.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===============================================================
          06. DESIGNING THE CORE EXPERIENCE
      =============================================================== */}
      <section id="topic-core-experience" className="scroll-mt-16 space-y-5">
        <div className="flex items-center gap-4 overflow-hidden">
          <h2 className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}>
            06. Designing the Core Experience
          </h2>
          <div className={`h-px flex-1 origin-left ${dividerLineClass}`} />
        </div>

        <div className="space-y-4">
          <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.015em]">
            Turning complex decisions into manageable moments.
          </h3>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            The platform addresses six interconnected experience stages, bridging initial interest with confident closing decisions.
          </p>

          {/* Stepper Tabs */}
          <div className="flex flex-wrap gap-2 pt-1">
            {coreExperiences.map((exp, idx) => (
              <button
                key={exp.id}
                type="button"
                onClick={() => setActiveExperience(idx)}
                className={`px-3 py-1.5 rounded-lg text-[13px] transition-all cursor-pointer ${
                  activeExperience === idx ? activePillBg : pillBg
                }`}
              >
                {exp.number}. {exp.title}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {(() => {
              const e = coreExperiences[activeExperience];
              return (
                <motion.div
                  key={e.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className={`p-5 sm:p-6 rounded-2xl border ${cardBg} space-y-4`}
                >
                  <div className="space-y-1">
                    <span className="text-[12px] font-mono text-emerald-500 font-semibold">
                      Experience {e.number}
                    </span>
                    <h4 className="text-[17px] sm:text-[18px] font-semibold leading-snug">
                      {e.title}
                    </h4>
                    <p className={`text-[13.5px] text-emerald-400 font-medium`}>{e.subtitle}</p>
                  </div>

                  <div className="space-y-3 pt-1">
                    <div className="space-y-1">
                      <div className={`text-[11.5px] uppercase tracking-wider font-semibold ${subtleText}`}>
                        The Challenge
                      </div>
                      <p className={`text-[13.5px] ${mutedText} leading-relaxed`}>
                        {e.challenge}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <div className={`text-[11.5px] uppercase tracking-wider font-semibold text-emerald-500`}>
                        The Design Solution
                      </div>
                      <p className={`text-[13.5px] ${highlightText} leading-relaxed`}>
                        {e.solution}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <div className={`text-[11.5px] uppercase tracking-wider font-semibold ${subtleText}`}>
                        Intended Experience
                      </div>
                      <p className={`text-[13.5px] ${mutedText} leading-relaxed`}>
                        {e.intended}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })()}
          </AnimatePresence>
        </div>
      </section>

      {/* ===============================================================
          07. INFORMATION ARCHITECTURE
      =============================================================== */}
      <section id="topic-architecture" className="scroll-mt-16 space-y-5">
        <div className="flex items-center gap-4 overflow-hidden">
          <h2 className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}>
            07. Information Architecture
          </h2>
          <div className={`h-px flex-1 origin-left ${dividerLineClass}`} />
        </div>

        <div className="space-y-4">
          <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.015em]">
            One platform. Multiple journeys. No unnecessary complexity.
          </h3>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            A multi-sided marketplace introduces a classic UX challenge: surfacing what is critical to a buyer without creating clutter for sellers or agents. The architecture organizes capabilities strictly around the user’s immediate objective.
          </p>

          {/* Architecture Matrix Table */}
          <div className={`rounded-2xl border ${cardBg} overflow-hidden`}>
            <div className="p-3.5 bg-white/[0.02] border-b border-inherit grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11.5px] font-semibold uppercase tracking-wider">
              <span className={subtleText}>Stakeholder</span>
              <span className={subtleText}>Primary Objective</span>
              <span className={subtleText}>Experience Focus</span>
            </div>
            <div className="divide-y divide-inherit">
              {architectureMatrix.map((row) => (
                <div
                  key={row.role}
                  className="p-3.5 sm:p-4 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 text-[13px]"
                >
                  <div className="font-medium text-emerald-400 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>{row.role}</span>
                  </div>
                  <div className={highlightText}>{row.objective}</div>
                  <div className={mutedText}>{row.emphasis}</div>
                </div>
              ))}
            </div>
          </div>

          <div className={`p-4 rounded-xl border ${cardBg} text-center`}>
            <span className={`text-[14px] font-medium text-emerald-400`}>
              Give everyone access to what they need, without making everyone navigate everything.
            </span>
          </div>
        </div>
      </section>

      {/* ===============================================================
          08. DESIGNING FOR CONFIDENCE
      =============================================================== */}
      <section id="topic-designing-for-confidence" className="scroll-mt-16 space-y-5">
        <div className="flex items-center gap-4 overflow-hidden">
          <h2 className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}>
            08. Designing for Confidence
          </h2>
          <div className={`h-px flex-1 origin-left ${dividerLineClass}`} />
        </div>

        <div className="space-y-4">
          <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.015em]">
            Trust is built through small, predictable interactions.
          </h3>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            Confidence does not arise from visual polish alone. It grows when property details behave predictably, interactions remain clear, and questions receive timely answers.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className={`p-4 rounded-xl border ${cardBg} space-y-1.5`}>
              <h4 className={`text-[14px] font-medium ${highlightText}`}>Clear Information</h4>
              <p className={`text-[13px] ${mutedText}`}>
                Pricing, maintenance fees, and immediate availability are prominent and transparent.
              </p>
            </div>
            <div className={`p-4 rounded-xl border ${cardBg} space-y-1.5`}>
              <h4 className={`text-[14px] font-medium ${highlightText}`}>Visible Next Steps</h4>
              <p className={`text-[13px] ${mutedText}`}>
                Users clearly understand whether they are requesting details, booking a visit, or seeking a trial.
              </p>
            </div>
            <div className={`p-4 rounded-xl border ${cardBg} space-y-1.5`}>
              <h4 className={`text-[14px] font-medium ${highlightText}`}>Transparent Communication</h4>
              <p className={`text-[13px] ${mutedText}`}>
                Live thread status lets buyers know exactly when an agent is reviewing their questions.
              </p>
            </div>
            <div className={`p-4 rounded-xl border ${cardBg} space-y-1.5`}>
              <h4 className={`text-[14px] font-medium ${highlightText}`}>Meaningful Choice</h4>
              <p className={`text-[13px] ${mutedText}`}>
                Users explore, save, and reconsider properties without every button feeling like a high-stakes commitment.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.02] border border-inherit text-center">
            <p className={`text-[14px] font-medium ${highlightText}`}>
              Confidence grows when the experience leaves fewer important questions unanswered.
            </p>
          </div>
        </div>
      </section>

      {/* ===============================================================
          09. BALANCING USER & BUSINESS NEEDS
      =============================================================== */}
      <section id="topic-balancing-needs" className="scroll-mt-16 space-y-5">
        <div className="flex items-center gap-4 overflow-hidden">
          <h2 className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}>
            09. Balancing User & Business Needs
          </h2>
          <div className={`h-px flex-1 origin-left ${dividerLineClass}`} />
        </div>

        <div className="space-y-4">
          <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.015em]">
            A better buying experience creates better conditions for meaningful engagement.
          </h3>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            An aggressive property platform might generate immediate clicks through urgent countdown timers, but it fractures buyer trust. A passive directory fails to help users progress toward an offer.
          </p>

          <div className={`p-5 rounded-2xl border ${cardBg} space-y-3`}>
            <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-emerald-500">
              <Scale className="w-3.5 h-3.5" />
              <span>The Sustainable Trade-Off</span>
            </div>
            <p className={`text-[15px] font-medium ${highlightText} leading-relaxed`}>
              Better UX does not mean pushing people to decide faster. It means helping them become ready to decide.
            </p>
            <p className={`text-[13px] ${mutedText} leading-relaxed pt-1 border-t ${dividerLineClass}`}>
              By creating structured milestones from casual searching to verified trial stays, MaybeAtHome weeds out casual noise while nurturing high-intent buyers into confident homeowners.
            </p>
          </div>
        </div>
      </section>

      {/* ===============================================================
          10. THE OUTCOME
      =============================================================== */}
      <section id="topic-outcomes" className="scroll-mt-16 space-y-5">
        <div className="flex items-center gap-4 overflow-hidden">
          <h2 className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}>
            10. The Outcome
          </h2>
          <div className={`h-px flex-1 origin-left ${dividerLineClass}`} />
        </div>

        <div className="space-y-4">
          <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.015em]">
            Connecting discovery, experience, and decision-making.
          </h3>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            The project delivered a full-stack property platform spanning responsive web and mobile touchpoints, with dedicated workflows for buyers, sellers, and real estate professionals.
          </p>

          <div className={`p-5 rounded-2xl border ${cardBg} space-y-3`}>
            <div className={`text-[12px] font-semibold uppercase tracking-wider ${subtleText}`}>
              Core Deliverables & Capabilities
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2.5 text-[13.5px]">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className={highlightText}>
                  Multi-modal discovery incorporating natural-language queries, map exploration, and multilingual voice search.
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-[13.5px]">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className={highlightText}>
                  Integrated Live Before You Buy trial workflow bridging digital browsing with physical overnight stays.
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-[13.5px]">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className={highlightText}>
                  In-app messaging and viewing scheduler preserving property context across conversations.
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-[13.5px]">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className={highlightText}>
                  Multi-sided workspace empowering agents and sellers to track active leads and schedule appointments.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ===============================================================
          11. EVALUATING SUCCESS
      =============================================================== */}
      <section id="topic-evaluation" className="scroll-mt-16 space-y-5">
        <div className="flex items-center gap-4 overflow-hidden">
          <h2 className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}>
            11. Evaluating Success
          </h2>
          <div className={`h-px flex-1 origin-left ${dividerLineClass}`} />
        </div>

        <div className="space-y-4">
          <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.015em]">
            Meaningful UX improvement needs meaningful evidence.
          </h3>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            A rigorous case study distinguishes between delivered features and validated user outcomes. The recommended evaluation framework measures five critical areas:
          </p>

          <div className={`rounded-2xl border ${cardBg} overflow-hidden`}>
            <div className="p-3.5 bg-white/[0.02] border-b border-inherit grid grid-cols-2 text-[11.5px] font-semibold uppercase tracking-wider">
              <span className={subtleText}>UX Objective</span>
              <span className={subtleText}>Recommended Measure</span>
            </div>
            <div className="divide-y divide-inherit">
              {evaluationMatrix.map((m) => (
                <div key={m.objective} className="p-3.5 sm:p-4 grid grid-cols-2 gap-3 text-[13px]">
                  <div className={`font-medium ${highlightText}`}>{m.objective}</div>
                  <div className={mutedText}>{m.measure}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===============================================================
          12. WHAT TO EXPLORE NEXT
      =============================================================== */}
      <section id="topic-explore-next" className="scroll-mt-16 space-y-5">
        <div className="flex items-center gap-4 overflow-hidden">
          <h2 className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}>
            12. What to Explore Next
          </h2>
          <div className={`h-px flex-1 origin-left ${dividerLineClass}`} />
        </div>

        <div className="space-y-4">
          <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.015em]">
            Make the experience as thoughtful as the decision itself.
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {futureExploration.map((item) => (
              <div key={item.title} className={`p-4 sm:p-5 rounded-2xl border ${cardBg} space-y-1.5`}>
                <h4 className={`text-[14px] font-medium ${highlightText}`}>{item.title}</h4>
                <p className={`text-[13px] ${mutedText} leading-relaxed`}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===============================================================
          13. REFLECTION
      =============================================================== */}
      <section id="topic-reflection" className="scroll-mt-16 space-y-6">
        <div className="flex items-center gap-4 overflow-hidden">
          <h2 className={`text-[13.5px] font-medium tracking-[-0.01em] shrink-0 ${highlightText}`}>
            13. Reflection
          </h2>
          <div className={`h-px flex-1 origin-left ${dividerLineClass}`} />
        </div>

        <div className="space-y-4">
          <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.015em]">
            The biggest design opportunity was never about showing more properties.
          </h3>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            It was about helping people make a decision they could feel good about. MaybeAtHome demonstrates why the best product experiences begin with human uncertainty rather than a list of features.
          </p>

          <p className={`text-[14.5px] ${mutedText} leading-[1.7]`}>
            A homebuyer does not simply want a better search result. They want to imagine their future, understand the risks, explore the possibilities, and feel confident about what comes next.
          </p>

          {/* Concluding Quote Banner */}
          <div className="p-6 sm:p-8 rounded-2xl bg-emerald-500/[0.08] border border-emerald-500/25 text-center space-y-3">
            <p className={`text-[16px] sm:text-[18px] font-medium ${highlightText} leading-relaxed`}>
              “Because finding a house is a search problem. Feeling at home is a human one.”
            </p>
            <div className="pt-2 flex items-center justify-center gap-2 text-[13.5px] font-medium text-emerald-400">
              <Home className="w-4 h-4" />
              <span>MaybeAtHome — Do not just find your next home. Experience it.</span>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
};
