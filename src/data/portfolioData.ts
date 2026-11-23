export interface CaseStudy {
  context: string;
  challenge: string;
  problemStatement: string;
  researchInsights: {
    stat: string;
    description: string;
  }[];
  architecturePoints: {
    title: string;
    description: string;
  }[];
  tokensUsed: {
    category: string;
    spec: string;
  }[];
  keyInnovations: string[];
  beforeAfter: {
    metric: string;
    before: string;
    after: string;
    change: string;
  }[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
    company: string;
  };
}

export interface CaseStudySection {
  id: string;
  title: string;
  content: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'saas' | 'web' | 'systems' | 'workflows';
  categoryLabel: string;
  client: string;
  year: string;
  role: string;
  impactMetric: string;
  impactLabel: string;
  summary: string;
  tags: string[];
  featured: boolean;
  uiTone: 'cobalt' | 'emerald' | 'violet' | 'amber';
  behanceUrl?: string;
  sections?: CaseStudySection[];
  caseStudy: CaseStudy;
}

export interface ExperienceItem {
  period: string;
  duration?: string;
  role: string;
  company: string;
  location: string;
  type: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level: string;
    context: string;
  }[];
  tools: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  university: string;
  location: string;
}

export const DESIGNER_INFO = {
  name: 'Vikram Bhandari',
  title: 'Senior UI & UX Designer',
  experienceYears: '6+',
  tagline: 'Architecting Enterprise SaaS, Web & Scalable Design Systems',
  bio: 'Product Designer with 6+ years of experience designing web, mobile, and enterprise SaaS products, along with scalable design systems. Skilled across the product lifecycle, from research and problem framing to prototyping, validation, and launch. Leverage AI tools such as Claude Code, Antigravity, and Lovable to build functional products from scratch and accelerate design workflows.',
  availability: 'Available for Senior UI & UX / Product Design Roles',
  location: 'New Delhi, India · Remote / Global',
  timezone: 'IST (UTC +5:30)',
  email: 'connect2vikrambhandari@gmail.com',
  phone: '+91 9582267525',
  resumePdfUrl: '/assets/aistudio/Vikram_Bhandari_2026_d80618d3.pdf',
  social: {
    behance: 'https://www.behance.net/vikrambhandari1',
    linkedin: 'https://www.linkedin.com/in/vikrambhandari1/',
    instagram: 'https://www.instagram.com/vikrambhandari1/',
    x: 'https://x.com/vikrambhandari1',
    medium: 'https://medium.com/@vikrambhandari1',
  },
  education: {
    degree: 'English Hons',
    institution: 'Motilal Nehru College',
    university: 'Delhi University',
    location: 'New Delhi, India',
  } as EducationItem,
  certifications: [
    {
      title: 'Human Computer Interaction Design',
      issuer: 'HCI Certification',
      date: 'December 2023',
    },
    {
      title: 'Google UX Design Certificate',
      issuer: 'Google',
      date: 'August 2021',
    },
  ] as CertificationItem[],
  allTools: [
    'Figma',
    'Sketch App',
    'Adobe XD',
    'FigJAM',
    'Claude Code',
    'Antigravity',
    'Lovable',
    'InVision Studio',
    'Zeplin',
    'Jira',
    'Confluence',
    'Slack',
    'Adobe Creative Suite',
    'Hotjar',
    'Google Analytics',
  ],
  stats: [
    {
      value: '6+',
      label: 'Years Experience',
      description: 'Web, Mobile & Enterprise SaaS Products',
    },
    {
      value: '+40%',
      label: 'User Retention Lift',
      description: 'Behavioral UX redesign at M&S Consulting',
    },
    {
      value: '+30%',
      label: 'Faster Dev Handoff',
      description: 'Scalable design systems & component specs',
    },
    {
      value: '9 hrs/wk',
      label: 'Saved via AI Workflows',
      description: 'Claude Code, Antigravity & Lovable automation',
    },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: 'security-place',
    title: 'Security Place',
    subtitle: 'Enterprise Security & Smart Monitoring Experience',
    category: 'saas',
    categoryLabel: 'Enterprise SaaS · UX/UI',
    client: 'Security Place',
    year: '2024',
    role: 'Sr. UI & UX Designer',
    impactMetric: 'Enterprise SaaS',
    impactLabel: 'End-to-End Product & System Design',
    summary:
      'Designed the end-to-end digital experience and scalable component library for Security Place, streamlining complex security monitoring, subscriber management, and multi-device workflows.',
    tags: ['Enterprise SaaS', 'Design Systems', 'User Research', 'Prototyping'],
    featured: true,
    uiTone: 'cobalt',
    behanceUrl: 'https://www.behance.net/vikrambhandari1',
    caseStudy: {
      context:
        'Led end-to-end product design for Security Place, creating a unified experience across web and mobile touchpoints.',
      challenge:
        'Simplifying dense security configurations and account workflows into a calm, intuitive user interface.',
      problemStatement:
        'How might we reduce usability friction across core security workflows while accelerating engineering handoff through reusable design tokens?',
      researchInsights: [
        {
          stat: '+40%',
          description:
            'Increase in user retention through behavioral data analysis and friction-free workflow redesign.',
        },
        {
          stat: '30%',
          description:
            'Faster design-to-development handoff via standardized Figma components and interaction patterns.',
        },
        {
          stat: 'WCAG 2.1',
          description:
            'Accessible contrast and responsive layout architecture across desktop and mobile.',
        },
      ],
      architecturePoints: [
        {
          title: 'Research & Problem Framing',
          description:
            'Used behavioral analytics and user feedback to identify friction points and restructure information architecture.',
        },
        {
          title: 'Scalable Design System',
          description:
            'Built reusable UI components, interaction patterns, and developer handoff documentation.',
        },
        {
          title: 'Prototyping & Validation',
          description:
            'Validated interactive prototypes with users and stakeholders prior to production release.',
        },
      ],
      tokensUsed: [
        {
          category: 'Design System',
          spec: 'Reusable Figma component library with documented interaction states',
        },
      ],
      keyInnovations: [
        'Redesigned core customer and operator journeys to eliminate usability friction and improve retention',
        'Built scalable design system components that improved design-to-development handoff speed by 30%',
        'Delivered responsive web and mobile prototypes validated through user feedback',
      ],
      beforeAfter: [],
    },
  },
  {
    id: 'euclid-visionary-optics',
    title: 'Euclid & Visitionary Optics',
    subtitle: 'Specialty Vision Care & Clinical Ordering Platform',
    category: 'saas',
    categoryLabel: 'MedTech & Optical SaaS',
    client: 'Euclid & Visitionary Optics',
    year: '2024',
    role: 'Sr. UI & UX Designer',
    impactMetric: 'MedTech SaaS',
    impactLabel: 'Clinical Workflow & Portal UX',
    summary:
      'Redesigned the digital ordering, clinical lens fitting, and practice management workflows for Euclid & Visitionary Optics—transforming complex optical parameters into an intuitive practitioner experience.',
    tags: ['Healthcare UX', 'Information Architecture', 'Design Systems', 'Web App'],
    featured: true,
    uiTone: 'emerald',
    behanceUrl: 'https://www.behance.net/vikrambhandari1',
    caseStudy: {
      context:
        'Designed digital product workflows for eye-care practitioners and optical specialists managing custom lens consultations and orders.',
      challenge:
        'Translating complex optical calculations and multi-step prescription forms into a clear, error-free digital workflow.',
      problemStatement:
        'How might we streamline practitioner ordering and patient management across Euclid & Visitionary Optics platforms?',
      researchInsights: [
        {
          stat: '+40%',
          description:
            'Retention and engagement lift driven by simplified navigation and clear visual hierarchy.',
        },
        {
          stat: '30%',
          description:
            'Faster engineering delivery using a unified design system across product modules.',
        },
        {
          stat: 'End-to-End',
          description:
            'Full lifecycle execution from practitioner research to production UI handoff.',
        },
      ],
      architecturePoints: [
        {
          title: 'Clinical Workflow Simplification',
          description:
            'Structured multi-parameter optical ordering into clear, guided steps with inline validation.',
        },
        {
          title: 'Unified Component System',
          description:
            'Created consistent data tables, patient cards, and order tracking modules.',
        },
      ],
      tokensUsed: [
        {
          category: 'Accessibility',
          spec: 'WCAG 2.1 compliant typography and high-clarity clinical data displays',
        },
      ],
      keyInnovations: [
        'Simplified complex lens configuration and ordering flows for eye-care professionals',
        'Established a unified visual language and component kit across Euclid & Visitionary Optics',
        'Reduced form errors and improved task completion speed through iterative usability testing',
      ],
      beforeAfter: [],
    },
  },
  {
    id: 'kept-health',
    title: "K'ept Health",
    subtitle: "Women's Health & Skin Wellness Mobile App",
    category: 'workflows',
    categoryLabel: "Women's Health · Mobile App",
    client: "K'ept Health",
    year: '2023',
    role: 'Research, Interface Design',
    impactMetric: '50+ Screens',
    impactLabel: "Women's Health Mobile App & Design System",
    summary:
      "Designed a 50+ screen mobile application and design system for K'ept Health ('Health, Powered by Women'), bridging the gap between their web platform and personalized mobile skin health tracking, telehealth care, and community building.",
    tags: ["Women's Health", 'Research', 'Interface Design', 'Design System', '50+ Screens'],
    featured: true,
    uiTone: 'amber',
    behanceUrl: 'https://www.behance.net/gallery/194463471/Womens-Health-App',
    caseStudy: {
      context:
        "Our website, currently focused on women's health information, had a strong user base but lacked the engagement and accessibility offered by a mobile app.",
      challenge:
        'Increasing user engagement and personalizing each woman’s skincare and healthcare journey on mobile.',
      problemStatement:
        "How might we bridge the gap between K'ept Health's web platform and everyday mobile accessibility to empower women to take control of their health?",
      researchInsights: [
        {
          stat: '50+ Screens',
          description:
            'End-to-end mobile interface system covering onboarding, skin analysis, notifications, and community.',
        },
      ],
      architecturePoints: [
        {
          title: 'Research & Discovery',
          description:
            'Conducted Surveys & Questionnaires, Competitor Analysis, and Website Analytics to prioritize mobile functionalities.',
        },
      ],
      tokensUsed: [
        {
          category: 'Design System',
          spec: 'Primary #FED839, Secondary #000000, Grey #FAFAFA · Editorial Serif + Clean Sans',
        },
      ],
      keyInnovations: [
        'Improved accessibility with clear navigation, health tracking tools, and a curated content library',
        'Enhanced functionality including guided AI face scanning and a multi-axis Skin Health Matrix',
        'Community building and treatment plan notifications ("Health, Powered by Women")',
      ],
      beforeAfter: [],
    },
  },
  {
    id: 'tour-me-app',
    title: 'Tour Me App',
    subtitle: 'Bringing distant places closer, one story at a time',
    category: 'web',
    categoryLabel: 'Travel & Tourism · Web & Mobile UX',
    client: 'TourMeApp, Israel',
    year: '2023 – 2024',
    role: 'UX Strategy & Experience Architecture',
    impactMetric: '5.0 / 5.0',
    impactLabel: 'Client Satisfaction · 3-Stage Rebuild',
    summary:
      'Reimagining virtual tourism through immersive discovery, meaningful storytelling, and seamless connections with local experiences across Web, iOS, and Android.',
    tags: [
      'UX Strategy',
      'Experience Architecture',
      'Destination Discovery',
      'Tour Booking',
      'Content Management',
    ],
    featured: true,
    uiTone: 'amber',
    behanceUrl: 'https://www.behance.net/vikrambhandari1',
    caseStudy: {
      context:
        'TourMeApp is a virtual tourism platform designed to make Israel’s historical and cultural destinations accessible through engaging digital experiences. The project involved substantially rebuilding an existing application and developing an administrative platform to support content management and operations.',
      challenge:
        'Exploring a destination digitally involves several different needs: understanding its history, visualizing its surroundings, finding relevant experiences, and connecting with tour providers. When these activities are disconnected, exploring can become more complicated than it needs to be.',
      problemStatement:
        'How might we make exploring unfamiliar destinations feel as intuitive, engaging, and connected as experiencing them in person?',
      researchInsights: [
        {
          stat: 'Discover',
          description:
            'Visual destination content combining imagery, maps, and cultural context.',
        },
        {
          stat: 'Connect',
          description:
            'Direct tour booking, chat, and call functionality preserving discovery context.',
        },
        {
          stat: 'Operate',
          description:
            'Centralized admin portal for seamless content curation and back-office management.',
        },
      ],
      architecturePoints: [
        {
          title: 'Discover → Explore → Understand → Connect → Engage',
          description:
            'A 5-stage connected journey bridging curiosity, education, booking, and traveler community.',
        },
        {
          title: 'Three-Stage Delivery Architecture',
          description:
            'Safely modernizing the app with zero downtime for existing active users.',
        },
      ],
      tokensUsed: [
        {
          category: 'Experience Framework',
          spec: 'Multimodal audio tours, interactive 3D map spatial markers, and contextual booking drawers',
        },
      ],
      keyInnovations: [
        'Substantially rebuilt existing application across 3 staged milestones with zero downtime',
        'Developed dedicated admin portal for content operations, multimedia assets, and tour management',
        'Integrated real-time chat, call, and instant booking into virtual destination discovery',
        'Achieved a verified 5.0 / 5.0 client satisfaction rating',
      ],
      beforeAfter: [],
    },
  },
  {
    id: 'maybeathome',
    title: 'MaybeAtHome',
    subtitle: 'What if you could live in a home before deciding it was yours?',
    category: 'web',
    categoryLabel: 'Real Estate / PropTech · Multi-Sided Experience',
    client: 'MaybeAtHome, France',
    year: '2023 – 2024',
    role: 'Product Experience & UX Strategy',
    impactMetric: 'PropTech UX',
    impactLabel: 'Live Before You Buy · Web & Mobile',
    summary:
      'Reimagining the home-buying journey through thoughtful discovery, real-life experiences, and confident decision-making across France and Europe.',
    tags: [
      'Product Experience',
      'UX Strategy',
      'Information Architecture',
      'Property Discovery',
      'Multi-Sided Platform',
    ],
    featured: true,
    uiTone: 'emerald',
    behanceUrl: 'https://www.behance.net/vikrambhandari1',
    caseStudy: {
      context:
        'Built around the philosophy of Live Before You Buy, MaybeAtHome connects buyers, sellers, and real estate professionals through a digital property experience that extends beyond conventional listings. The platform brings together property discovery, detailed listings, location exploration, communication, visit scheduling, and opportunities to experience a potential home before purchasing it.',
      challenge:
        'Property platforms have made finding homes convenient, but access to more data does not automatically create confidence. Staged photos and short visits rarely reveal what living in a space truly feels like.',
      problemStatement:
        'How might we help people move from finding a property they like to feeling confident that it is the right place to call home?',
      researchInsights: [
        {
          stat: 'Live First',
          description:
            'Connecting buyers with physical trial stays to experience a home before committing.',
        },
        {
          stat: 'Contextual',
          description:
            'Tri-perspective listings uniting visual, practical, and neighborhood lifestyle details.',
        },
        {
          stat: 'Connected',
          description:
            'Persistent property context across buyer-agent messaging and visit scheduling.',
        },
      ],
      architecturePoints: [
        {
          title: 'Discover → Understand → Visit → Experience → Decide',
          description:
            'An experience-led proposition transforming property search into an informed decision companion.',
        },
        {
          title: 'Multi-Sided Stakeholder Architecture',
          description:
            'Unified yet customized workspaces tailored for buyers, homeowners, and licensed real estate agents.',
        },
      ],
      tokensUsed: [
        {
          category: 'Experience System',
          spec: 'Multi-modal natural-language search, contextual messaging drawers, and trial reservation flows',
        },
      ],
      keyInnovations: [
        'Pioneered the "Live Before You Buy" digital-to-physical trial stay reservation experience',
        'Designed multi-modal discovery with natural language queries, maps, and 4-language voice input',
        'Built persistent property context directly into in-app messaging and viewing appointment scheduling',
        'Created dedicated operational dashboards for agents and sellers to track qualified buyer intent',
      ],
      beforeAfter: [],
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: 'May 2024 — Present',
    duration: '2 yrs 6 mos',
    role: 'Sr. UI & UX Designer',
    company: 'M&S Consulting',
    location: 'Enterprise SaaS · AT&T, Salesforce & Charter',
    type: 'Full-Time',
    description:
      'Leading end-to-end product design, scalable design systems, and AI-accelerated workflows for enterprise SaaS products supporting global clients including AT&T, Salesforce, and Charter.',
    achievements: [
      'Led end-to-end product design for enterprise SaaS products supporting clients including AT&T, Salesforce, and Charter, spanning research, problem definition, interaction design, prototyping, and developer handoff.',
      'Built and evolved scalable design systems with reusable components, interaction patterns, and documentation, improving design-to-development handoff speed by 30%.',
      'Mentored junior designers through design critiques, feedback sessions, and collaborative problem-solving, raising quality and consistency across team deliverables.',
      'Automated repetitive design and operational workflows using AI (Claude Code, Antigravity, Lovable), saving approx 9 hrs per week.',
      'Used behavioral and user-feedback data to identify usability friction and redesign key experiences, contributing to a 40% increase in user retention.',
    ],
    technologies: [
      'Enterprise SaaS',
      'Design Systems',
      'Figma & FigJAM',
      'Claude Code',
      'Antigravity',
      'Lovable',
      'Hotjar',
      'Google Analytics',
    ],
  },
  {
    period: 'Aug 2021 — Mar 2024',
    duration: '2 yrs 8 mos',
    role: 'UI & UX Designer',
    company: 'Ahex Technologies',
    location: 'Web, Android & iOS Product Design',
    type: 'Full-Time',
    description:
      'Owned end-to-end web and mobile product design across Android, iOS, and responsive web, partnering closely with Product Managers and executive stakeholders.',
    achievements: [
      'Partnered with Product Managers to define KPIs and success metrics prior to design execution, aligning UX improvements with measurable business outcomes.',
      'Designed end-to-end web and mobile experiences across Android, iOS, and responsive web, translating user needs and business requirements into flows, wireframes, prototypes, and production-ready UI.',
      'Presented design solutions to stakeholders, effectively communicating design vision and securing project approvals.',
    ],
    technologies: [
      'Android & iOS UX',
      'Responsive Web',
      'KPI Strategy',
      'User Flows & Wireframing',
      'Prototyping',
      'Stakeholder Presentations',
    ],
  },
  {
    period: 'Apr 2019 — Feb 2021',
    duration: '1 yr 11 mos',
    role: 'Assistant UI & UX Designer',
    company: 'Grezpay Technologies',
    location: 'Fintech Platform & Payment UX',
    type: 'Full-Time',
    description:
      'Collaborated with cross-functional teams to design and optimize a digital fintech platform through user research and continuous A/B experimentation.',
    achievements: [
      'Partnered with cross-functional teams to design a fintech platform, improving user adoption and engagement by 25%.',
      'Improved interfaces through A/B testing, resulting in more intuitive user interactions and higher engagement.',
    ],
    technologies: [
      'Fintech UX',
      'A/B Testing',
      'Usability Testing',
      'Wireframing',
      'Interactive UI',
      'Agile Methodology',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [];
export const DESIGN_PRINCIPLES = [];
