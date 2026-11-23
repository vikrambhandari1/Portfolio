import React, { useRef, useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Copy,
  Check,
  Send,
  CheckCircle2,
} from 'lucide-react';
import {
  DESIGNER_INFO,
  Project,
  ExperienceItem,
} from '../data/portfolioData.ts';
import { ProjectMockup } from './illustrations/ProjectMockup.tsx';
import { SubtleReveal } from './SubtleReveal.tsx';

interface DmcgLayoutProps {
  designerInfo: typeof DESIGNER_INFO;
  projects: Project[];
  experiences: ExperienceItem[];
  onSelectProject: (project: Project) => void;
}

type CategoryId = 'projects' | 'company' | 'ai-work' | 'education' | 'contact';

export const DmcgLayout: React.FC<DmcgLayoutProps> = ({
  designerInfo,
  projects,
  experiences,
  onSelectProject,
}) => {
  const projectTrackRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState<CategoryId>('projects');
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const navCategories: { id: CategoryId; label: string; index: string }[] = [
    { id: 'projects', label: 'Projects', index: '01' },
    { id: 'company', label: 'Company', index: '02' },
    { id: 'ai-work', label: 'Work with AI', index: '03' },
    { id: 'education', label: 'Education', index: '04' },
    { id: 'contact', label: 'Contact Us', index: '05' },
  ];

  const aiWorkflowCards = [
    {
      index: '01',
      tool: 'Claude Code',
      role: 'Functional Product Building',
      metric: '0 → 1 Prototypes',
      summary:
        'Building working web applications and interactive UI components directly from design specifications to validate real product flows.',
    },
    {
      index: '02',
      tool: 'Antigravity',
      role: 'Workflow & Ops Automation',
      metric: '~9 hrs/wk Saved',
      summary:
        'Automating repetitive design, documentation, and operational handoff workflows across enterprise product squads.',
    },
    {
      index: '03',
      tool: 'Lovable',
      role: 'Rapid Full-Stack Validation',
      metric: '30% Faster Handoff',
      summary:
        'Accelerating design-to-development parity by pairing Figma design systems with live browser-based product previews.',
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.38;
      for (const cat of navCategories) {
        const el = document.getElementById(cat.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(cat.id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollProjects = (direction: 'left' | 'right') => {
    if (!projectTrackRef.current) return;
    const scrollAmount = 580;
    projectTrackRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  const scrollToCategory = (id: CategoryId) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyEmail = () => {
    try {
      navigator.clipboard.writeText(designerInfo.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="relative pb-28">
      {/* =====================================================================
          01 / PROJECTS — DMCG Immediate Immersion & Horizontal Sliding Reel
      ===================================================================== */}
      <section
        id="projects"
        className="pt-12 pb-20 lg:pt-16 lg:pb-28 border-b border-white/[0.06]"
      >
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
          {/* Minimalist DMCG Intro Statement (No Clutter) */}
          <SubtleReveal className="max-w-3xl mb-14 lg:mb-16">
            <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.025em] text-[#F3EFE6] leading-[1.22]">
              {designerInfo.name} is a {designerInfo.title} with{' '}
              <span className="text-[#E2D5BE]">
                {designerInfo.experienceYears} years of experience
              </span>{' '}
              designing enterprise SaaS, web, and mobile products alongside scalable design systems.
            </h1>
          </SubtleReveal>

          {/* Category 01 Bar */}
          <div className="flex items-center justify-between gap-4 pb-6 mb-6 border-b border-white/[0.06]">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#A39E93]">
              <span className="text-[#E2D5BE] font-medium">01</span>
              <span>/</span>
              <span className="text-[#F3EFE6] font-medium">Selected Projects</span>
            </div>

            <div className="flex items-center gap-4">
              <a
                href={designerInfo.social.behance}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs text-[#E2D5BE] hover:text-[#F3EFE6] transition-colors"
              >
                <span>Behance Archive</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollProjects('left')}
                  aria-label="Scroll projects left"
                  className="w-8 h-8 rounded-full border border-white/[0.1] hover:border-[#E2D5BE]/50 flex items-center justify-center text-[#A39E93] hover:text-[#F3EFE6] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollProjects('right')}
                  aria-label="Scroll projects right"
                  className="w-8 h-8 rounded-full border border-white/[0.1] hover:border-[#E2D5BE]/50 flex items-center justify-center text-[#A39E93] hover:text-[#F3EFE6] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Sliding Project Track (Studio DMCG Signature) */}
        <div
          ref={projectTrackRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory px-6 sm:px-10 pb-4 no-scrollbar max-w-[1400px] mx-auto"
          style={{ scrollbarWidth: 'none' }}
        >
          {projects.map((project, idx) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="snap-start shrink-0 w-[84vw] sm:w-[480px] lg:w-[540px] group cursor-pointer"
            >
              {/* Clean Visual Frame */}
              <div className="h-[300px] sm:h-[340px] rounded-2xl overflow-hidden border border-white/[0.08] group-hover:border-[#E2D5BE]/45 transition-all duration-500 bg-[#0B0F19]/80 mb-4">
                <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.02]">
                  <ProjectMockup projectId={project.id} />
                </div>
              </div>

              {/* Minimalist 1-Line Caption Below Image (Exact dmcg.co pattern) */}
              <div className="flex items-baseline justify-between gap-4 px-1">
                <div className="flex items-baseline gap-2.5 min-w-0">
                  <span className="text-xs text-[#A39E93]">0{idx + 1}</span>
                  <h2 className="text-base sm:text-lg font-medium text-[#F3EFE6] group-hover:text-[#E2D5BE] transition-colors truncate">
                    {project.title}
                  </h2>
                </div>
                <span className="text-xs text-[#E2D5BE] shrink-0">
                  {project.impactMetric}
                </span>
              </div>
            </div>
          ))}

          {/* Final Card in Horizontal Track: Direct Behance Portfolio Portal */}
          <a
            href={designerInfo.social.behance}
            target="_blank"
            rel="noreferrer"
            className="snap-start shrink-0 w-[75vw] sm:w-[360px] group flex flex-col justify-between"
          >
            <div className="h-[300px] sm:h-[340px] rounded-2xl border border-white/[0.08] group-hover:border-[#E2D5BE]/45 transition-all duration-500 bg-[#0B0F19]/60 backdrop-blur-xl p-8 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#A39E93]">
                <span>External Archive</span>
                <ArrowUpRight className="w-4 h-4 text-[#E2D5BE] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
              <div>
                <div className="text-2xl font-normal text-[#F3EFE6] group-hover:text-[#E2D5BE] transition-colors mb-2">
                  View Complete Behance Portfolio
                </div>
                <p className="text-xs text-[#A39E93]">
                  behance.net/vikrambhandari1
                </p>
              </div>
            </div>
            <div className="flex items-baseline justify-between gap-4 px-1 mt-4">
              <span className="text-base font-medium text-[#F3EFE6]">
                Behance Showcase
              </span>
              <span className="text-xs text-[#E2D5BE]">All Works ↗</span>
            </div>
          </a>
        </div>
      </section>

      {/* =====================================================================
          02 / COMPANY — Single-Scroll Minimalist Experience Index
      ===================================================================== */}
      <section
        id="company"
        className="py-20 lg:py-28 border-b border-white/[0.06]"
      >
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
          {/* Category 02 Header */}
          <div className="flex items-center justify-between gap-4 pb-6 mb-12 border-b border-white/[0.06]">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#A39E93]">
              <span className="text-[#E2D5BE] font-medium">02</span>
              <span>/</span>
              <span className="text-[#F3EFE6] font-medium">Company &amp; Experience</span>
            </div>
            <span className="text-xs text-[#A39E93]">
              {designerInfo.experienceYears} Years Total
            </span>
          </div>

          {/* 3-Column Single-Scroll Company Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {experiences.map((exp, idx) => (
              <SubtleReveal
                key={exp.company}
                delay={idx * 0.05}
                className="rounded-2xl border border-white/[0.08] hover:border-[#E2D5BE]/35 transition-colors bg-[#0B0F19]/65 backdrop-blur-xl p-7 sm:p-8 flex flex-col justify-between min-h-[260px]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#A39E93] mb-6">
                    <span>{exp.period}</span>
                    <span className="text-[#E2D5BE]">{exp.duration}</span>
                  </div>

                  <h3 className="text-2xl font-medium text-[#F3EFE6] tracking-[-0.015em] mb-1">
                    {exp.company}
                  </h3>
                  <div className="text-sm text-[#E2D5BE] mb-5">{exp.role}</div>

                  <p className="text-sm text-[#A39E93] leading-[1.7]">
                    {exp.description}
                  </p>
                </div>

                <div className="pt-5 mt-6 border-t border-white/[0.06] text-xs text-[#F3EFE6]/85">
                  {exp.location}
                </div>
              </SubtleReveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          03 / WORK WITH AI — Single-Scroll AI Workflows & Systems
      ===================================================================== */}
      <section
        id="ai-work"
        className="py-20 lg:py-28 border-b border-white/[0.06]"
      >
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
          {/* Category 03 Header */}
          <div className="flex items-center justify-between gap-4 pb-6 mb-12 border-b border-white/[0.06]">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#A39E93]">
              <span className="text-[#E2D5BE] font-medium">03</span>
              <span>/</span>
              <span className="text-[#F3EFE6] font-medium">Work with AI</span>
            </div>
            <span className="text-xs text-[#E2D5BE]">
              Claude Code · Antigravity · Lovable
            </span>
          </div>

          {/* Minimalist Statement + 3-Card Row */}
          <SubtleReveal className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-normal text-[#F3EFE6] tracking-[-0.02em] leading-[1.3]">
              Leveraging AI tools to build functional products from scratch, accelerate design systems, and save{' '}
              <span className="text-[#E2D5BE]">~9 hours per week</span>.
            </h2>
          </SubtleReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {aiWorkflowCards.map((item, idx) => (
              <SubtleReveal
                key={item.tool}
                delay={idx * 0.05}
                className="rounded-2xl border border-white/[0.08] hover:border-[#E2D5BE]/35 transition-colors bg-[#0B0F19]/65 backdrop-blur-xl p-7 sm:p-8 flex flex-col justify-between min-h-[230px]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#A39E93] mb-6">
                    <span>{item.index}</span>
                    <span className="text-[#E2D5BE] font-medium">
                      {item.metric}
                    </span>
                  </div>

                  <h3 className="text-2xl font-medium text-[#F3EFE6] tracking-[-0.015em] mb-1">
                    {item.tool}
                  </h3>
                  <div className="text-xs text-[#E2D5BE] mb-4">{item.role}</div>

                  <p className="text-sm text-[#A39E93] leading-[1.7]">
                    {item.summary}
                  </p>
                </div>
              </SubtleReveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          04 / EDUCATION — Single-Scroll Education, Certifications & Tools
      ===================================================================== */}
      <section
        id="education"
        className="py-20 lg:py-28 border-b border-white/[0.06]"
      >
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
          {/* Category 04 Header */}
          <div className="flex items-center justify-between gap-4 pb-6 mb-12 border-b border-white/[0.06]">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#A39E93]">
              <span className="text-[#E2D5BE] font-medium">04</span>
              <span>/</span>
              <span className="text-[#F3EFE6] font-medium">
                Education &amp; Certifications
              </span>
            </div>
            <span className="text-xs text-[#A39E93]">Academic &amp; UX Credentials</span>
          </div>

          {/* 3-Column Credentials Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Degree Card */}
            <SubtleReveal className="rounded-2xl border border-white/[0.08] bg-[#0B0F19]/65 backdrop-blur-xl p-7 sm:p-8 flex flex-col justify-between min-h-[190px]">
              <div className="flex items-center justify-between text-xs text-[#A39E93] mb-6">
                <span>Degree</span>
                <span className="text-[#E2D5BE]">
                  {designerInfo.education.university}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-medium text-[#F3EFE6] mb-1">
                  {designerInfo.education.degree}
                </h3>
                <p className="text-sm text-[#A39E93]">
                  {designerInfo.education.institution} ·{' '}
                  {designerInfo.education.location}
                </p>
              </div>
            </SubtleReveal>

            {/* Certification Cards */}
            {designerInfo.certifications.map((cert, idx) => (
              <SubtleReveal
                key={cert.title}
                delay={(idx + 1) * 0.05}
                className="rounded-2xl border border-white/[0.08] bg-[#0B0F19]/65 backdrop-blur-xl p-7 sm:p-8 flex flex-col justify-between min-h-[190px]"
              >
                <div className="flex items-center justify-between text-xs text-[#A39E93] mb-6">
                  <span>Certification</span>
                  <span className="text-[#E2D5BE]">{cert.date}</span>
                </div>
                <div>
                  <h3 className="text-xl font-medium text-[#F3EFE6] mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-[#A39E93]">{cert.issuer}</p>
                </div>
              </SubtleReveal>
            ))}
          </div>

          {/* Single Quiet Typographic Index of Tools */}
          <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#A39E93]">
            <span className="uppercase tracking-widest text-[#E2D5BE] shrink-0">
              Tools &amp; Stack
            </span>
            <p className="leading-relaxed sm:text-right">
              {designerInfo.allTools.join(' · ')}
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          05 / CONTACT US — Minimalist DMCG Contact Stage
      ===================================================================== */}
      <section id="contact" className="py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
          {/* Category 05 Header */}
          <div className="flex items-center justify-between gap-4 pb-6 mb-12 border-b border-white/[0.06]">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#A39E93]">
              <span className="text-[#E2D5BE] font-medium">05</span>
              <span>/</span>
              <span className="text-[#F3EFE6] font-medium">Contact Us</span>
            </div>
            <span className="text-xs text-[#E2D5BE]">
              {designerInfo.location}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left 6 Columns: Direct Studio DMCG-Style Contact Links */}
            <SubtleReveal className="lg:col-span-6 space-y-8">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#A39E93] mb-3">
                  Direct Inquiries
                </p>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="group inline-flex items-center gap-3 text-xl sm:text-3xl font-normal text-[#F3EFE6] hover:text-[#E2D5BE] transition-colors cursor-pointer break-all text-left"
                >
                  <span>{designerInfo.email}</span>
                  {copiedEmail ? (
                    <Check className="w-5 h-5 text-[#E2D5BE] shrink-0" />
                  ) : (
                    <Copy className="w-5 h-5 opacity-40 group-hover:opacity-100 shrink-0 transition-opacity" />
                  )}
                </button>
                <div className="mt-2 text-lg text-[#A39E93]">
                  <a
                    href={`tel:${designerInfo.phone.replace(/\s+/g, '')}`}
                    className="hover:text-[#F3EFE6] transition-colors"
                  >
                    {designerInfo.phone}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-white/[0.06] text-sm">
                <a
                  href={designerInfo.social.behance}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#E2D5BE] hover:text-[#F3EFE6] transition-colors"
                >
                  <span>Behance</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={designerInfo.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#F3EFE6] hover:text-[#E2D5BE] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={designerInfo.social.medium}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#F3EFE6] hover:text-[#E2D5BE] transition-colors"
                >
                  <span>Medium</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={designerInfo.resumePdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  download="Vikram_Bhandari_2026.pdf"
                  className="inline-flex items-center gap-1 text-[#A39E93] hover:text-[#F3EFE6] transition-colors"
                >
                  <span>Resume PDF</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </SubtleReveal>

            {/* Right 6 Columns: Minimalist Message Form */}
            <SubtleReveal delay={0.05} className="lg:col-span-6">
              {submitted ? (
                <div className="rounded-2xl border border-white/[0.08] bg-[#0B0F19]/65 backdrop-blur-xl p-8 space-y-4">
                  <div className="inline-flex items-center gap-2 text-sm text-[#E2D5BE]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Message Prepared</span>
                  </div>
                  <p className="text-sm text-[#A39E93] leading-relaxed">
                    Thank you, {name}. Click below to send directly via your mail client.
                  </p>
                  <div className="flex items-center gap-3 pt-2">
                    <a
                      href={`mailto:${designerInfo.email}?subject=${encodeURIComponent(
                        `Inquiry from ${name}`
                      )}&body=${encodeURIComponent(
                        `Name: ${name}\nEmail: ${email}\n\n${message}`
                      )}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E2D5BE] text-[#07090E] text-xs font-semibold hover:bg-[#F3EFE6] transition-colors"
                    >
                      <span>Open Mail App</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="px-4 py-2.5 rounded-full border border-white/[0.1] text-xs text-[#A39E93] hover:text-[#F3EFE6] cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleContactSubmit}
                  className="rounded-2xl border border-white/[0.08] bg-[#0B0F19]/65 backdrop-blur-xl p-7 sm:p-8 space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#07090E]/80 border border-white/[0.08] text-sm text-[#F3EFE6] placeholder:text-[#A39E93]/50 focus:outline-none focus:border-[#E2D5BE]"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#07090E]/80 border border-white/[0.08] text-sm text-[#F3EFE6] placeholder:text-[#A39E93]/50 focus:outline-none focus:border-[#E2D5BE]"
                    />
                  </div>
                  <textarea
                    rows={3}
                    required
                    placeholder="Message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#07090E]/80 border border-white/[0.08] text-sm text-[#F3EFE6] placeholder:text-[#A39E93]/50 focus:outline-none focus:border-[#E2D5BE]"
                  />
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E2D5BE] hover:bg-[#F3EFE6] text-[#07090E] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </SubtleReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          DMCG-Style Floating Bottom Category Index Dock
      ===================================================================== */}
      <nav
        aria-label="Category Index"
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-[95vw]"
      >
        <div className="flex items-center gap-1 p-1.5 rounded-full bg-[#0B0F1A]/90 backdrop-blur-2xl border border-white/[0.12] shadow-[0_20px_50px_rgba(0,0,0,0.75)] overflow-x-auto">
          {navCategories.map((cat) => {
            const isActive = activeSection === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => scrollToCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#E2D5BE] text-[#07090E] font-semibold'
                    : 'text-[#A39E93] hover:text-[#F3EFE6]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
