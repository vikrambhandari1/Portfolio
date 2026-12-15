import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Copy,
  Heart,
  Target,
  Lightbulb,
  Layers,
  ClipboardCheck,
  Sprout,
  Calendar,
  Camera,
  MessageSquare,
  Users,
} from 'lucide-react';

export interface PlantifyTopic {
  id: string;
  title: string;
}

export const PLANTIFY_TOPICS: PlantifyTopic[] = [
  { id: 'overview', title: 'Overview' },
  { id: 'challenge-goal', title: 'Challenge & Goal' },
  { id: 'process-timeline', title: 'Design Process & Timeline' },
  { id: 'user-research', title: 'User Research & Insights' },
  { id: 'persona-empathy', title: 'User Persona & Empathy Map' },
  { id: 'competitor-journey', title: 'Competitor Study & Journey Map' },
  { id: 'ia-wireframes', title: 'IA & Lo-Fi Wireframes' },
  { id: 'design-system', title: 'Design System' },
  { id: 'hifi-design', title: 'High Fidelity Design (Hi-Fi)' },
];

interface PlantifyCaseStudyProps {
  theme: 'dark' | 'light';
}

const DESIGN_PROCESS_STEPS = [
  { id: 'empathize', label: 'Empathize', icon: Heart },
  { id: 'define', label: 'Define', icon: Target },
  { id: 'ideate', label: 'Ideate', icon: Lightbulb },
  { id: 'prototype', label: 'Prototype', icon: Layers },
  { id: 'test', label: 'Test', icon: ClipboardCheck },
];

const TIMELINE_WEEKS = [
  {
    week: 'Week 1',
    tasks: [
      'Strategy (business & goal)',
      'Research, Survey, Competitor Analysis',
      'Affinity Mapping, User Journey, Sitemap, IA, Sketch, Wireframe',
    ],
  },
  {
    week: 'Week 2',
    tasks: [
      'Research, Survey, Competitor Analysis',
      'Affinity Mapping, User Journey, Sitemap, IA, Sketch, Wireframe',
    ],
  },
  {
    week: 'Week 3',
    tasks: [
      'Styleguide',
      'Affinity Mapping, User Journey, Sitemap, IA, Sketch, Wireframe',
      'UI Research, Visual Design',
    ],
  },
  {
    week: 'Week 4',
    tasks: ['Prototype, Test', 'UI Research, Visual Design'],
  },
  {
    week: 'Week 5',
    tasks: ['Presentation'],
  },
];

const SURVEY_CHARTS = [
  {
    question: 'How many plants you owe?',
    slices: [
      { label: 'less than 10%', pct: 62, color: '#39D353' },
      { label: 'more than 10%', pct: 23, color: '#F59E0B' },
      { label: 'small garden', pct: 15, color: '#3B82F6' },
    ],
  },
  {
    question: 'How do you purchase your plant essentials?',
    slices: [
      { label: 'Online', pct: 42, color: '#39D353' },
      { label: 'Offline', pct: 55, color: '#F59E0B' },
      { label: 'small garden', pct: 3, color: '#3B82F6' },
    ],
  },
  {
    question: 'Do you yourself take care of your plants?',
    slices: [
      { label: 'Yes', pct: 74, color: '#39D353' },
      { label: 'No', pct: 26, color: '#F59E0B' },
    ],
  },
  {
    question: 'Would you need some help in growing a plant?',
    slices: [
      { label: 'it will be helpful', pct: 72, color: '#39D353' },
      { label: "i'm not sure", pct: 16, color: '#F59E0B' },
      { label: 'not intrested', pct: 12, color: '#3B82F6' },
    ],
  },
  {
    question: 'Do you know how to take care of your plants?',
    slices: [
      { label: 'Yes', pct: 65, color: '#39D353' },
      { label: 'No', pct: 35, color: '#F59E0B' },
    ],
  },
  {
    question: 'Would you like an app for keeping your plants healthy?',
    slices: [
      { label: 'it will be very helpfull', pct: 66, color: '#39D353' },
      { label: "i'm not sure", pct: 20, color: '#F59E0B' },
      { label: 'not intrested', pct: 14, color: '#3B82F6' },
    ],
  },
];

const KEY_INSIGHTS = [
  'The health needs of plant vary from species to species which makes remembering information based upon individual species needs difficult to remember if the gardener tends to more than one plant at a time.',
  'Gardeners often pick the wrong type of plant species based on their specific indoor gardening situation.',
  'Much like the outdoors the environment elements indoors can fluctuate, its difficult to track these changes.',
  "Caring for a plant becomes difficult as maintenance often occurs based upon the gardener's external schedule. This schedule may not align with plant needs.",
];

const EMPATHY_QUADRANTS = [
  {
    title: 'Hears',
    items: [
      'Tips from friends',
      'Plants have a great effect on humans well-being and health',
      'Compliments about her plants',
    ],
  },
  {
    title: 'Thinks',
    items: [
      'What are the best condition for plants?',
      'When was the last time I watered the plant?',
      'I need to organise the plant care',
      'Is this enough water for plants?',
    ],
  },
  {
    title: 'Does',
    items: [
      'Adds information to calendar',
      'Asks friends for tips',
      'Water plants',
      'Looks for information about plants online',
      'Looks for flower pots',
    ],
  },
  {
    title: 'Sees',
    items: [
      "Beautifully growing plants at friend's house",
      'Plant care app ads',
      'Place in the living room for a plant',
      'Leaves in bad conditions',
    ],
  },
];

const COMPETITORS = [
  {
    name: 'Waterbot',
    badgeBg: '#FACC15',
    badgeText: '#171717',
    symbol: '🌱',
    description:
      'Waterbot is a simple mobile application which reminds user to watch houseplants.',
    pros: ['Simplicity of function plant', 'Watering notification'],
    cons: [
      'No intuitive navigation',
      'No information daily plant care',
      'Outdated appearance of the application',
    ],
  },
  {
    name: 'NatureID',
    badgeBg: '#86EFAC',
    badgeText: '#14532D',
    symbol: '🌿',
    description:
      'NatureID is a mobile app that helps to identify a plant, allows user to learn more about plants and help in daily care.',
    pros: ['Intuitive navigation', 'Attractive UI plants identification'],
    cons: ['Inability to see future tasks', 'No specific dates for tasks'],
  },
  {
    name: 'Hedira',
    badgeBg: '#14532D',
    badgeText: '#FACC15',
    symbol: 'H',
    description:
      'Hedira is a free app which connects the user with its house plants and help to care for them.',
    pros: ['Simple and clear navigation', 'Helpful notification'],
    cons: [
      'The plant cannot be identified with the camera',
      'No specific dates for tasks',
    ],
  },
];

const JOURNEY_PHASES = [
  {
    phase: '"Maybe an app would help me with my plants"',
    color: '#67E8F9',
    actions: ['To find a gardening app'],
    needs: [
      'I want a way to find info at any time',
      'I want a way to form care habits for my plants',
      "I don't know a lot about plants",
    ],
    touchpoints: [
      'Check online for gardening apps',
      'Check their features',
      'Check if they provide what the user needs',
    ],
    feeling: '🤔',
    opportunity: 'Clear onboarding & free core care features',
  },
  {
    phase: 'Homepage & Searching',
    color: '#86EFAC',
    actions: [
      'Search info about plants',
      'How to care & search about pests',
      'Set care reminders',
    ],
    needs: [
      'Find info without complicated language',
      "I don't want to pay to use basic features",
    ],
    touchpoints: ['Navigation bar', 'Search bar', 'Care page & My plants page'],
    feeling: '🙂',
    opportunity: 'Simplify interface · Simple and concise info',
  },
  {
    phase: 'Adding Plants & Reminders',
    color: '#FDE047',
    actions: ['Add a specific plant to my list', 'Set care reminders'],
    needs: [
      'I want to have all my plants gathered in one place',
      'I want to cross out my task & set day/time of reminder',
    ],
    touchpoints: ['My plants page', 'Add plant feature', 'Care page'],
    feeling: '🥳',
    opportunity: 'Straightforward button to add a plant & set reminders',
  },
  {
    phase: '"My plant is dying, I need help" · Ask Expert',
    color: '#A7F3D0',
    actions: [
      'Looking for a way to get help for their plants',
      'Ask help / advice / question for a plant',
    ],
    needs: [
      'I want to ask for help/advice',
      "Sometimes I don't know what to do with overwhelming info",
    ],
    touchpoints: ['Ask for help button', 'Ask help page & Message box'],
    feeling: '😊',
    opportunity: 'Option to ask an expert with simple messaging',
  },
];

const IA_BRANCHES = [
  {
    title: 'Home',
    children: ['Todays Task', 'Upcoming Tasks', 'View all Tasks', 'Calender'],
  },
  {
    title: 'My Plants',
    children: ['Plant Details', 'Plant Care', 'Common Issues', 'Calender'],
  },
  {
    title: 'Community',
    children: ['Feed', 'Read Article', 'Bookmarks', 'Write an Article'],
  },
  {
    title: 'More',
    children: ['Identify Plant', 'Look for Plant', 'Diagnose'],
  },
];

const PLANTIFY_COLORS = [
  { hex: '#607D8B', name: 'Slate Blue-Grey', darkText: false },
  { hex: '#0CAA00', name: 'Plantify Leaf Green', darkText: false },
  { hex: '#B0B0B0', name: 'Silver Grey', darkText: false },
  { hex: '#767676', name: 'Charcoal Grey', darkText: false },
  { hex: '#F5F5F5', name: 'Soft Surface White', darkText: true, border: true },
];

const PLANTIFY_TYPOGRAPHY = [
  { role: 'Heading 1', spec: 'Bold 24px', className: 'text-[21px] font-bold' },
  { role: 'Heading 2', spec: 'Bold 18px', className: 'text-[17px] font-bold' },
  { role: 'Heading 3', spec: 'Bold 16px', className: 'text-[15px] font-bold' },
  { role: 'Paragraph', spec: 'Regular 14px', className: 'text-[13.5px] font-normal' },
  { role: 'Subtitle 1', spec: 'Bold 14px', className: 'text-[13.5px] font-bold' },
  { role: 'Subtitle 2', spec: 'Regular 12px', className: 'text-[12px] font-normal' },
  { role: 'Caption', spec: 'Regular 10px', className: 'text-[11px] font-normal' },
  { role: 'Button Text', spec: 'Medium 16px', className: 'text-[14.5px] font-medium' },
];

export const PlantifyCaseStudy: React.FC<PlantifyCaseStudyProps> = ({
  theme,
}) => {
  const isDark = theme === 'dark';
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [activeJourneyIdx, setActiveJourneyIdx] = useState<number>(0);
  const [hoveredIaBranch, setHoveredIaBranch] = useState<string | null>(null);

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

  return (
    <div className="space-y-16">
      {/* =====================================================================
          1. OVERVIEW & HERO SHOWCASE
      ===================================================================== */}
      <section id="topic-overview" className="scroll-mt-16 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className={`rounded-xl p-6 sm:p-8 text-center space-y-5 overflow-hidden ${cardSurface}`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0CAA00]/15 text-[#0CAA00] text-[12px] font-medium">
            <Sprout className="w-3.5 h-3.5" />
            <span>Mobile UX Case Study · Smart Plant Care</span>
          </div>

          <div className="space-y-2.5 max-w-[460px] mx-auto">
            <h1 className={`text-[22px] sm:text-[25px] font-bold tracking-tight ${highlightText}`}>
              Maybeathome – A Plant Care App
            </h1>
            <p className={`text-[13.5px] leading-[1.65] ${mutedText}`}>
              Maybeathome is an application dedicated to all plant enthusiasts. It
              supports users in the daily care of plants. Appropriate knowledge
              about individual species makes it easier to keep plants alive,
              green and healthy.
            </p>
          </div>

          <figure className="pt-2 rounded-xl overflow-hidden">
            <img
              src="/assets/plantify/hero-screens.jpg"
              alt="Maybeathome Hero Screens — Today's Task Dashboard, My Task Calendar, and Plant Care Species View"
              className="w-full h-auto rounded-lg object-cover"
              decoding="async"
              fetchPriority="high"
            />
            <figcaption className={`pt-2.5 text-[11.5px] italic text-center ${subtleText}`}>
              Hero screens — Today&apos;s Task dashboard, My Task Calendar, and plant care guide
            </figcaption>
          </figure>
        </motion.div>

        {/* Project Metadata Bar */}
        <div
          className={`grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl text-[12.5px] ${cardSurface}`}
        >
          <div>
            <div className={`text-[11px] uppercase tracking-wider ${subtleText}`}>
              Product
            </div>
            <div className={`font-medium mt-0.5 ${highlightText}`}>
              Maybeathome
            </div>
          </div>
          <div>
            <div className={`text-[11px] uppercase tracking-wider ${subtleText}`}>
              Role
            </div>
            <div className={`font-medium mt-0.5 ${highlightText}`}>
              UX Research &amp; UI Design
            </div>
          </div>
          <div>
            <div className={`text-[11px] uppercase tracking-wider ${subtleText}`}>
              Timeline
            </div>
            <div className={`font-medium mt-0.5 ${highlightText}`}>
              5 Weeks End-to-End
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
          2. THE CHALLENGE, THE GOAL & WHY THIS TOPIC?
      ===================================================================== */}
      <section id="topic-challenge-goal" className="scroll-mt-16 space-y-5">
        {renderSectionHeader('Challenge & Goal')}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className={`p-5 rounded-xl space-y-2 ${cardSurface}`}>
            <h3 className={`text-[15px] font-bold ${highlightText}`}>
              The Challenge
            </h3>
            <p className={`text-[13.5px] leading-[1.65] ${mutedText}`}>
              People are so busy nowadays that they often tend to forget to take
              care of their precious plants. In most of the cases plants dies
              due to lack of skills, knowledge and care required for a plant to
              be healthy.
            </p>
          </div>

          <div className={`p-5 rounded-xl space-y-2 border-l-4 border-l-[#0CAA00] ${cardSurface}`}>
            <h3 className={`text-[15px] font-bold ${highlightText}`}>
              The Goal
            </h3>
            <p className={`text-[13.5px] leading-[1.65] ${mutedText}`}>
              To design a solution that helps the user with relevant knowledge
              and guidance to take care of their plants. Also to ensure their
              plant plantify in the most beautiful way possible.
            </p>
          </div>
        </div>

        <div className={`p-6 rounded-xl space-y-3 ${cardSurface}`}>
          <h3 className={`text-[15.5px] font-bold ${highlightText}`}>
            Why this Topic?
          </h3>
          <p className={`text-[13.5px] leading-[1.7] ${mutedText}`}>
            Caring for a plant can be difficult. For gardeners, whether new or
            seasoned, there is a list of variable necessary to be consistently
            when gardening indoors in order for a plant to plantify and thrive,
            or for those who really struggle to care for their plants, simply
            live. Navigating the constraints and environmental issues indoor
            gardening creates for growth makes diagnosing why a plant may not be
            flourishing increasingly difficult.
          </p>
          <p className={`text-[13.5px] leading-[1.7] ${mutedText}`}>
            So we have decided to design an app to help gardeners overcome the
            environment issues and constraints that occur as a result of indoor
            gardening. Its Bluetooth-enabled sensor records and transmits
            information to the interactive application based on a variety of
            variables that are implicit to healthy plant growth, assisting the
            gardener in understanding their plants&rsquo; needs and allowing
            them to tend them accordingly.
          </p>
        </div>
      </section>

      {/* =====================================================================
          3. DESIGN PROCESS & TIMELINE
      ===================================================================== */}
      <section id="topic-process-timeline" className="scroll-mt-16 space-y-5">
        {renderSectionHeader('Design Process & Timeline')}

        {/* 5-Stage Design Process */}
        <div className={`p-5 sm:p-6 rounded-xl space-y-4 ${cardSurface}`}>
          <div className={`text-[12px] font-semibold uppercase tracking-wider ${subtleText}`}>
            Design Process
          </div>
          <div className="grid grid-cols-5 gap-2 sm:gap-3 text-center">
            {DESIGN_PROCESS_STEPS.map((step) => {
              const IconComp = step.icon;
              return (
                <div key={step.id} className="flex flex-col items-center gap-2">
                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/[0.07] text-[#38BDF8] flex items-center justify-center shadow-sm`}
                  >
                    <IconComp className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <span className={`text-[11.5px] sm:text-[12.5px] font-medium ${highlightText}`}>
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 5-Week Sprint Timeline */}
        <div className={`p-5 sm:p-6 rounded-xl space-y-4 ${cardSurface}`}>
          <div className="flex items-center justify-between">
            <span className={`text-[12px] font-semibold uppercase tracking-wider ${subtleText}`}>
              5-Week Project Timeline
            </span>
            <span className={`text-[11.5px] ${mutedText}`}>
              Strategy → Research → IA → UI &amp; Testing
            </span>
          </div>

          <div className="space-y-3">
            {TIMELINE_WEEKS.map((wk) => (
              <div
                key={wk.week}
                className={`p-3.5 rounded-lg border ${borderClass} flex flex-col sm:flex-row sm:items-center gap-2.5`}
              >
                <span className="text-[12px] font-semibold px-2.5 py-1 rounded bg-[#F59E0B]/15 text-[#F59E0B] shrink-0 w-fit">
                  {wk.week}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {wk.tasks.map((task) => (
                    <span
                      key={task}
                      className={`text-[11.5px] px-2.5 py-1 rounded-md border border-[#38BDF8]/30 bg-[#38BDF8]/[0.08] ${highlightText}`}
                    >
                      {task}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. USER RESEARCH & KEY INSIGHTS
      ===================================================================== */}
      <section id="topic-user-research" className="scroll-mt-16 space-y-5">
        {renderSectionHeader('User Research & Insights')}

        <p className={`text-[13.5px] leading-[1.65] ${mutedText}`}>
          Before delving into the features and overall UX of Plantify, user
          interviews were conducted. The interviewees included friends and
          family as well as one individual who was employed by a greenhouse.
          This process was completed to gain a better understanding of the
          problem.
        </p>

        {/* 6 Quantitative Survey Breakdown Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {SURVEY_CHARTS.map((chart) => (
            <div
              key={chart.question}
              className={`p-4 rounded-xl space-y-3 ${cardSurface}`}
            >
              <h4 className={`text-[13px] font-semibold leading-snug ${highlightText}`}>
                {chart.question}
              </h4>

              {/* Segmented Horizontal Distribution Bar */}
              <div className="w-full h-2.5 rounded-full overflow-hidden flex gap-0.5">
                {chart.slices.map((s) => (
                  <div
                    key={s.label}
                    style={{ width: `${s.pct}%`, backgroundColor: s.color }}
                    className="h-full first:rounded-l-full last:rounded-r-full"
                  />
                ))}
              </div>

              <div className="space-y-1">
                {chart.slices.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-center justify-between text-[11.5px]"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-sm shrink-0"
                        style={{ backgroundColor: s.color }}
                      />
                      <span className={mutedText}>{s.label}</span>
                    </div>
                    <span className={`font-mono text-[11px] ${highlightText}`}>
                      {s.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Key Insights */}
        <div className={`p-5 sm:p-6 rounded-xl space-y-3 ${cardSurface}`}>
          <h3 className={`text-[14.5px] font-bold ${highlightText}`}>
            Key Insights
          </h3>
          <ul className="space-y-2.5">
            {KEY_INSIGHTS.map((insight) => (
              <li
                key={insight}
                className={`flex items-start gap-2.5 text-[13px] leading-[1.6] ${mutedText}`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#0CAA00] mt-2 shrink-0" />
                <span>{insight}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* =====================================================================
          5. USER PERSONA & EMPATHY MAPPING
      ===================================================================== */}
      <section id="topic-persona-empathy" className="scroll-mt-16 space-y-5">
        {renderSectionHeader('User Persona & Empathy Map')}

        {/* User Persona Card — Natasha Sharma */}
        <div className={`p-6 rounded-xl space-y-5 ${cardSurface}`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4 border-current/10">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-[#607D8B] text-white font-bold text-[15px] flex items-center justify-center shrink-0">
                NS
              </div>
              <div>
                <h3 className={`text-[15.5px] font-bold ${highlightText}`}>
                  Natasha Sharma
                </h3>
                <p className={`text-[12px] ${mutedText}`}>
                  28 · Financial Advisor · Masters in Business · Delhi
                </p>
              </div>
            </div>

            <div
              className={`px-3.5 py-2 rounded-lg border ${borderClass} text-[12px] font-medium ${highlightText}`}
            >
              &ldquo;My Calendar is full Green, Green tabs equal meetings not
              plants&rdquo;
            </div>
          </div>

          <div className="space-y-2">
            <div className={`text-[12px] font-semibold uppercase tracking-wider ${subtleText}`}>
              About
            </div>
            <p className={`text-[13px] leading-[1.65] ${mutedText}`}>
              Natasha is married and has a daughter as well as 2 cats. She works
              as a financial advisor and wants to make her office more inviting
              with greenery. But can&rsquo;t keep a plant alive. Natasha
              doesn&rsquo;t want to crowd her task and work calendar with plant
              things, but needs serious structure to keep her office alive.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className={`p-4 rounded-lg border ${borderClass} space-y-2`}>
              <div className="text-[12.5px] font-bold text-[#0CAA00]">
                Goals
              </div>
              <ol className={`list-decimal list-inside space-y-1 text-[12.5px] ${mutedText}`}>
                <li>Have beautiful office</li>
                <li>Maintenance of plants</li>
                <li>Needs structure to keep her office alive</li>
              </ol>
            </div>

            <div className={`p-4 rounded-lg border ${borderClass} space-y-2`}>
              <div className="text-[12.5px] font-bold text-[#EF4444]">
                Frustrations
              </div>
              <ol className={`list-decimal list-inside space-y-1 text-[12.5px] ${mutedText}`}>
                <li>Doesn&rsquo;t have much free time to take care</li>
                <li>Frustrated when plant dies</li>
                <li>Too busy schedule to water plants</li>
              </ol>
            </div>
          </div>
        </div>

        {/* Empathy Mapping 4-Quadrant Grid */}
        <div className="space-y-3">
          <h3 className={`text-[14px] font-bold ${highlightText}`}>
            Empathy Mapping
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {EMPATHY_QUADRANTS.map((quad) => (
              <div
                key={quad.title}
                className={`p-4 rounded-xl space-y-2.5 ${cardSurface}`}
              >
                <div className={`text-[13.5px] font-bold ${highlightText}`}>
                  {quad.title}
                </div>
                <ul className="space-y-1.5">
                  {quad.items.map((item) => (
                    <li
                      key={item}
                      className={`flex items-start gap-2 text-[12.5px] leading-[1.5] ${mutedText}`}
                    >
                      <span className="w-1 h-1 rounded-full bg-[#607D8B] mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. COMPETITOR STUDY & USER JOURNEY MAP
      ===================================================================== */}
      <section id="topic-competitor-journey" className="scroll-mt-16 space-y-5">
        {renderSectionHeader('Competitor Study & Journey Map')}

        <p className={`text-[13.5px] leading-[1.65] ${mutedText}`}>
          A competitive analysis was conducted to inform the design process.
          Conducting this analysis allowed for a better understanding of where
          this product would stand in the market and the strengths and
          weaknesses of direct competition.
        </p>

        {/* 3 Competitors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {COMPETITORS.map((comp) => (
            <div
              key={comp.name}
              className={`p-4 rounded-xl flex flex-col justify-between space-y-3.5 ${cardSurface}`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-[15px] shadow-sm shrink-0"
                    style={{
                      backgroundColor: comp.badgeBg,
                      color: comp.badgeText,
                    }}
                  >
                    {comp.symbol}
                  </span>
                  <h4 className={`text-[14px] font-bold ${highlightText}`}>
                    {comp.name}
                  </h4>
                </div>
                <p className={`text-[12px] leading-[1.55] ${mutedText}`}>
                  {comp.description}
                </p>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-current/10 text-[11.5px]">
                <div>
                  <span className="font-semibold text-[#0CAA00] block mb-1">
                    Pros
                  </span>
                  <ul className={`space-y-1 ${mutedText}`}>
                    {comp.pros.map((p) => (
                      <li key={p}>• {p}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="font-semibold text-[#EF4444] block mb-1">
                    Cons
                  </span>
                  <ul className={`space-y-1 ${mutedText}`}>
                    {comp.cons.map((c) => (
                      <li key={c}>• {c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive User Journey Map */}
        <div className={`p-5 rounded-xl space-y-4 ${cardSurface}`}>
          <div className="flex items-center justify-between">
            <div>
              <h3 className={`text-[14.5px] font-bold ${highlightText}`}>
                User Journey Map
              </h3>
              <p className={`text-[12px] ${mutedText}`}>
                Mapping user actions, pain points, touchpoints, and product
                opportunities
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {JOURNEY_PHASES.map((jp, idx) => {
              const isSelected = activeJourneyIdx === idx;
              return (
                <button
                  key={jp.phase}
                  type="button"
                  onClick={() => setActiveJourneyIdx(idx)}
                  className={`px-3 py-1.5 rounded-lg text-[11.5px] font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#0CAA00] text-white shadow-sm'
                      : `${borderClass} border ${mutedText}`
                  }`}
                >
                  Phase {idx + 1} · {jp.feeling}
                </button>
              );
            })}
          </div>

          {(() => {
            const activePhase = JOURNEY_PHASES[activeJourneyIdx];
            return (
              <div
                className={`p-4 rounded-lg border ${borderClass} space-y-3 text-[12.5px]`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`font-semibold ${highlightText}`}>
                    {activePhase.phase}
                  </span>
                  <span className="text-[18px]">{activePhase.feeling}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <div className={`text-[11px] uppercase tracking-wider mb-1 ${subtleText}`}>
                      Actions
                    </div>
                    <ul className={`space-y-1 ${mutedText}`}>
                      {activePhase.actions.map((a) => (
                        <li key={a}>• {a}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className={`text-[11px] uppercase tracking-wider mb-1 ${subtleText}`}>
                      Needs &amp; Pains
                    </div>
                    <ul className={`space-y-1 ${mutedText}`}>
                      {activePhase.needs.map((n) => (
                        <li key={n}>• {n}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className={`text-[11px] uppercase tracking-wider mb-1 ${subtleText}`}>
                      Touchpoints
                    </div>
                    <ul className={`space-y-1 ${mutedText}`}>
                      {activePhase.touchpoints.map((t) => (
                        <li key={t}>• {t}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2 border-t border-current/10 flex items-center justify-between text-[12px]">
                  <span className={`font-medium ${subtleText}`}>
                    Opportunity:
                  </span>
                  <span className={`font-medium text-[#0CAA00]`}>
                    {activePhase.opportunity}
                  </span>
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* =====================================================================
          7. INFORMATION ARCHITECTURE & LO-FI WIREFRAMES
      ===================================================================== */}
      <section id="topic-ia-wireframes" className="scroll-mt-16 space-y-5">
        {renderSectionHeader('IA & Lo-Fi Wireframes')}

        {/* Information Architecture Tree (Connected rounded orthogonal joints) */}
        <div className={`p-5 sm:p-6 rounded-xl space-y-4 ${cardSurface}`}>
          <div className={`text-[12px] font-semibold uppercase tracking-wider ${subtleText}`}>
            Information Architecture
          </div>

          {(() => {
            const hoveredIdx = IA_BRANCHES.findIndex(
              (b) => b.title === hoveredIaBranch
            );
            const hasHover = hoveredIdx !== -1;
            const neutralLineBg = isDark ? 'bg-white/20' : 'bg-black/20';
            const neutralLineBorder = isDark
              ? 'border-white/20'
              : 'border-black/20';
            const activeLineBg = 'bg-[#0CAA00]';
            const activeLineBorder = 'border-[#0CAA00]';

            return (
              <div className="w-full flex flex-col items-center">
                {/* Top Vertical Chain: Splash Screen -> Login / Sign Up (Flush, zero gap) */}
                <div className="flex flex-col items-center">
                  <div
                    className={`px-4 py-1.5 rounded-md border text-[12px] font-medium transition-colors duration-200 ${
                      hasHover
                        ? 'border-[#0CAA00]/60 bg-[#0CAA00]/[0.07]'
                        : borderClass
                    } ${highlightText}`}
                  >
                    Splash Screen
                  </div>
                  <div
                    className={`w-px h-4 transition-colors duration-200 ${
                      hasHover ? activeLineBg : neutralLineBg
                    }`}
                  />
                  <div
                    className={`px-4 py-1.5 rounded-md border text-[12px] font-medium transition-colors duration-200 ${
                      hasHover
                        ? 'border-[#0CAA00]/75 bg-[#0CAA00]/[0.10]'
                        : borderClass
                    } ${highlightText}`}
                  >
                    Login / Sign Up
                  </div>
                  <div
                    className={`w-px h-4 transition-colors duration-200 ${
                      hasHover ? activeLineBg : neutralLineBg
                    }`}
                  />
                </div>

                {/* 4 IA Branches — connected via rounded orthogonal elbows on both sm (4-col) & mobile (2x2) */}
                <div className="w-full grid grid-cols-2 sm:grid-cols-4">
                  {IA_BRANCHES.map((branch, colIdx) => {
                    const isHovered = hoveredIdx === colIdx;
                    const isFirst = colIdx === 0;
                    const isLast = colIdx === IA_BRANCHES.length - 1;
                    const isMobileLeft = colIdx % 2 === 0;
                    const isMobileBottomActive =
                      hoveredIdx === 2 || hoveredIdx === 3;

                    // Exact desktop 4-column directional trunk highlights from center root
                    const col1LeftActive = colIdx === 1 && hoveredIdx === 0;
                    const col1RightActive =
                      colIdx === 1 && (hoveredIdx === 0 || hoveredIdx === 1);
                    const col2LeftActive =
                      colIdx === 2 && (hoveredIdx === 2 || hoveredIdx === 3);
                    const col2RightActive = colIdx === 2 && hoveredIdx === 3;

                    return (
                      <div
                        key={branch.title}
                        onMouseEnter={() => setHoveredIaBranch(branch.title)}
                        onMouseLeave={() => setHoveredIaBranch(null)}
                        className="relative flex flex-col items-center min-w-0"
                      >
                        {/* Mobile-only center vertical spine carrying root down from Row 1 to Row 2 */}
                        {colIdx === 0 && (
                          <span
                            className={`sm:hidden pointer-events-none absolute right-0 top-0 bottom-0 w-px transition-colors duration-200 ${
                              isMobileBottomActive
                                ? `${activeLineBg} z-10`
                                : neutralLineBg
                            }`}
                          />
                        )}

                        {/* Mobile (< sm) 2-Column Rounded Orthogonal Connector */}
                        <div className="sm:hidden relative w-full h-5">
                          {isMobileLeft ? (
                            <span
                              className={`pointer-events-none absolute top-0 bottom-0 left-1/2 right-0 border-t border-l rounded-tl-lg transition-colors duration-200 ${
                                isHovered
                                  ? `${activeLineBorder} z-10`
                                  : neutralLineBorder
                              }`}
                            />
                          ) : (
                            <span
                              className={`pointer-events-none absolute top-0 bottom-0 left-0 right-1/2 border-t border-r rounded-tr-lg transition-colors duration-200 ${
                                isHovered
                                  ? `${activeLineBorder} z-10`
                                  : neutralLineBorder
                              }`}
                            />
                          )}
                        </div>

                        {/* Desktop (sm+) 4-Column Rounded Orthogonal Connector (Zero Overhang) */}
                        <div className="hidden sm:block relative w-full h-5">
                          {isFirst ? (
                            <span
                              className={`pointer-events-none absolute top-0 bottom-0 left-1/2 right-0 border-t border-l rounded-tl-lg transition-colors duration-200 ${
                                isHovered
                                  ? `${activeLineBorder} z-10`
                                  : neutralLineBorder
                              }`}
                            />
                          ) : isLast ? (
                            <span
                              className={`pointer-events-none absolute top-0 bottom-0 left-0 right-1/2 border-t border-r rounded-tr-lg transition-colors duration-200 ${
                                isHovered
                                  ? `${activeLineBorder} z-10`
                                  : neutralLineBorder
                              }`}
                            />
                          ) : (
                            <>
                              <span
                                className={`pointer-events-none absolute top-0 left-0 right-1/2 h-px transition-colors duration-200 ${
                                  col1LeftActive || col2LeftActive
                                    ? `${activeLineBg} z-10`
                                    : neutralLineBg
                                }`}
                              />
                              <span
                                className={`pointer-events-none absolute top-0 left-1/2 right-0 h-px transition-colors duration-200 ${
                                  col1RightActive || col2RightActive
                                    ? `${activeLineBg} z-10`
                                    : neutralLineBg
                                }`}
                              />
                              <span
                                className={`pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px transition-colors duration-200 ${
                                  isHovered
                                    ? `${activeLineBg} z-10`
                                    : neutralLineBg
                                }`}
                              />
                            </>
                          )}
                        </div>

                        {/* Branch Card */}
                        <div className="w-full px-1.5 pb-2 sm:pb-0 flex-1 flex flex-col">
                          <div
                            className={`p-3 rounded-lg border flex-1 transition-colors duration-200 ${
                              isHovered
                                ? 'border-[#0CAA00]/75 bg-[#0CAA00]/[0.05]'
                                : borderClass
                            }`}
                          >
                            <div
                              className={`text-[12.5px] font-semibold pb-1.5 border-b transition-colors duration-200 ${
                                isHovered
                                  ? 'text-[#0CAA00] border-[#0CAA00]/30'
                                  : 'text-[#0CAA00] border-current/10'
                              }`}
                            >
                              {branch.title}
                            </div>

                            {/* Connected Child Screens with Flush Rounded L-Elbows */}
                            <ul className="w-full flex flex-col">
                              {branch.children.map((node, childIdx) => {
                                const isLastChild =
                                  childIdx === branch.children.length - 1;
                                const railBg = isHovered
                                  ? activeLineBg
                                  : neutralLineBg;
                                const railBorder = isHovered
                                  ? activeLineBorder
                                  : neutralLineBorder;

                                return (
                                  <li
                                    key={node}
                                    className="w-full flex flex-col min-w-0"
                                  >
                                    <div
                                      className={`relative w-full ${
                                        childIdx === 0 ? 'h-2' : 'h-1.5'
                                      }`}
                                    >
                                      <span
                                        className={`pointer-events-none absolute left-1.5 top-0 bottom-0 w-px transition-colors duration-200 ${railBg}`}
                                      />
                                    </div>
                                    <div className="relative flex items-stretch pl-3.5 min-w-0">
                                      {!isLastChild && (
                                        <span
                                          className={`pointer-events-none absolute left-1.5 top-0 bottom-0 w-px transition-colors duration-200 ${railBg}`}
                                        />
                                      )}
                                      <span
                                        className={`pointer-events-none absolute left-1.5 top-0 h-1/2 w-2 border-l border-b rounded-bl-md transition-colors duration-200 ${railBorder}`}
                                      />
                                      <span
                                        className={`flex-1 min-w-0 px-2 py-1 rounded text-[11.5px] border transition-colors duration-200 ${
                                          isHovered
                                            ? isDark
                                              ? 'bg-[#0CAA00]/12 border-[#0CAA00]/45 text-[#EDEDED]'
                                              : 'bg-[#0CAA00]/10 border-[#0CAA00]/40 text-[#171717]'
                                            : isDark
                                            ? 'bg-white/[0.04] border-transparent'
                                            : 'bg-black/[0.04] border-transparent'
                                        } ${isHovered ? '' : mutedText}`}
                                      >
                                        {node}
                                      </span>
                                    </div>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </div>

        {/* Lo-Fi Wireframes Grid Image */}
        <figure className={`rounded-xl overflow-hidden p-3 space-y-2.5 ${cardSurface}`}>
          <div className="flex items-center justify-between px-1">
            <span className={`text-[12.5px] font-semibold ${highlightText}`}>
              Lo-Fi Wireframes
            </span>
            <span className={`text-[11px] ${subtleText}`}>
              20 Low-Fidelity Screen Flows
            </span>
          </div>
          <img
            src="/assets/plantify/lofi-wireframes.jpg"
            alt="Plantify Lo-Fi Wireframes — Login, Onboarding, My Plants, Calendar, Diagnose, and Community"
            className="w-full h-auto rounded-lg object-cover"
            loading="lazy"
            decoding="async"
          />
          <figcaption className={`px-1 text-[11.5px] italic text-center ${subtleText}`}>
            Low-fidelity wireframe flows across onboarding, calendar, diagnosis, and community
          </figcaption>
        </figure>
      </section>

      {/* =====================================================================
          8. DESIGN SYSTEM (COLOUR PALETTE & INTER TYPOGRAPHY)
      ===================================================================== */}
      <section id="topic-design-system" className="scroll-mt-16 space-y-5">
        {renderSectionHeader('Design System')}

        {/* Colour Palette Swatches */}
        <div className={`p-5 sm:p-6 rounded-xl space-y-4 ${cardSurface}`}>
          <div className="flex items-center justify-between">
            <span className={`text-[12px] font-semibold uppercase tracking-wider ${subtleText}`}>
              Colour Palette
            </span>
            <span className={`text-[11px] ${subtleText}`}>
              Click any swatch to copy hex
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {PLANTIFY_COLORS.map((swatch) => {
              const isCopied = copiedHex === swatch.hex;
              return (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => handleCopyHex(swatch.hex)}
                  style={{ backgroundColor: swatch.hex }}
                  className={`h-20 rounded-tl-lg rounded-tr-2xl rounded-br-lg rounded-bl-lg p-3 flex flex-col justify-between text-left transition-transform active:scale-95 cursor-pointer shadow-sm ${
                    swatch.border ? 'border border-black/15' : ''
                  } ${swatch.darkText ? 'text-[#222222]' : 'text-white'}`}
                >
                  <span className="text-[10px] opacity-80 font-medium">
                    {swatch.name}
                  </span>
                  <span className="text-[12px] font-mono font-semibold flex items-center justify-between">
                    <span>{swatch.hex}</span>
                    {isCopied ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3 h-3 opacity-70" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Inter Typography System */}
        <div className={`p-5 sm:p-6 rounded-xl space-y-4 ${cardSurface}`}>
          <div className="flex items-baseline justify-between border-b pb-3 border-current/10">
            <div>
              <div className={`text-[12px] font-semibold uppercase tracking-wider ${subtleText}`}>
                Typography
              </div>
              <div className={`text-[20px] font-semibold mt-0.5 ${highlightText}`}>
                Inter
              </div>
            </div>
            <div className={`text-[28px] font-light ${subtleText}`}>Aa</div>
          </div>

          <div className={`text-[11.5px] font-mono tracking-widest leading-relaxed ${mutedText}`}>
            <div>A B C D E F G H I J K L M N O P Q R S T U V W X Y Z</div>
            <div>a b c d e f g h i j k l m n o p q r s t u v w x y z</div>
            <div>0 1 2 3 4 5 6 7 8 9</div>
          </div>

          <div className="space-y-2.5 pt-2">
            {PLANTIFY_TYPOGRAPHY.map((item) => (
              <div
                key={item.role}
                className="flex items-baseline justify-between gap-4 py-1 border-b border-current/5 last:border-b-0"
              >
                <span className={`${item.className} ${highlightText}`}>
                  {item.role}
                </span>
                <span className={`text-[12px] font-mono ${mutedText}`}>
                  {item.spec}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. HIGH FIDELITY DESIGN (HI-FI)
      ===================================================================== */}
      <section id="topic-hifi-design" className="scroll-mt-16 space-y-5">
        {renderSectionHeader('High Fidelity Design (Hi-Fi)')}

        {/* Core Hi-Fi Feature Highlights */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            {
              icon: Calendar,
              title: "Today's Task & Calendar",
              desc: '75% daily ring progress & watering schedules',
            },
            {
              icon: Camera,
              title: 'Plant Scanner',
              desc: 'Camera identification & disease diagnosis',
            },
            {
              icon: Users,
              title: 'Community Feed',
              desc: 'Articles, re-potting tips & plant care stories',
            },
            {
              icon: MessageSquare,
              title: 'Ask an Expert',
              desc: '1-on-1 botanist chat with photo sharing',
            },
          ].map((feat) => {
            const IconComp = feat.icon;
            return (
              <div
                key={feat.title}
                className={`p-3.5 rounded-xl space-y-1.5 ${cardSurface}`}
              >
                <IconComp className="w-4 h-4 text-[#0CAA00]" />
                <div className={`text-[12.5px] font-semibold ${highlightText}`}>
                  {feat.title}
                </div>
                <p className={`text-[11px] leading-[1.45] ${mutedText}`}>
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* High-Resolution Hi-Fi Screens Showcase Part 1 */}
        <figure className={`rounded-xl overflow-hidden p-3 space-y-2.5 ${cardSurface}`}>
          <div className="flex items-center justify-between px-1">
            <span className={`text-[12.5px] font-semibold ${highlightText}`}>
              Onboarding, OTP Verification, Home &amp; My Plants
            </span>
            <span className={`text-[11px] ${subtleText}`}>Hi-Fi Screens</span>
          </div>
          <img
            src="/assets/plantify/hifi-screens-1.jpg"
            alt="Plantify Hi-Fi Screens — Login, Phone OTP, Sign Up, Home Dashboard, and My Plants"
            className="w-full h-auto rounded-lg object-cover"
            loading="lazy"
            decoding="async"
          />
          <figcaption className={`px-1 text-[11.5px] italic text-center ${subtleText}`}>
            High-fidelity screens — login, phone OTP, home dashboard, and My Plants
          </figcaption>
        </figure>

        {/* High-Resolution Hi-Fi Screens Showcase Part 2 */}
        <figure className={`rounded-xl overflow-hidden p-3 space-y-2.5 ${cardSurface}`}>
          <div className="flex items-center justify-between px-1">
            <span className={`text-[12.5px] font-semibold ${highlightText}`}>
              Community, Task Calendar, Camera Scanner, Diagnose &amp; Ask an Expert
            </span>
            <span className={`text-[11px] ${subtleText}`}>Hi-Fi Screens</span>
          </div>
          <img
            src="/assets/plantify/hifi-screens-2.jpg"
            alt="Plantify Hi-Fi Screens — Community, Profile, My Task Calendar, Plant Scanner, Diagnose, and Ask an Expert"
            className="w-full h-auto rounded-lg object-cover"
            loading="lazy"
            decoding="async"
          />
          <figcaption className={`px-1 text-[11.5px] italic text-center ${subtleText}`}>
            High-fidelity screens — community, task calendar, scanner, diagnosis, and expert chat
          </figcaption>
        </figure>
      </section>
    </div>
  );
};
