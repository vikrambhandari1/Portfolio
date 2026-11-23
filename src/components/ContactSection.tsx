import React, { useState } from 'react';
import {
  Copy,
  Check,
  Send,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import { DESIGNER_INFO } from '../data/portfolioData.ts';
import { SubtleReveal } from './SubtleReveal.tsx';

interface ContactSectionProps {
  designerInfo: typeof DESIGNER_INFO;
  isEditing: boolean;
  onUpdateDesignerInfo: (updated: Partial<typeof DESIGNER_INFO>) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  designerInfo,
  isEditing,
  onUpdateDesignerInfo,
}) => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    try {
      navigator.clipboard.writeText(designerInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-24 lg:py-32 border-b border-white/[0.06] bg-transparent relative"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Centered Comet-Style Section Header */}
        <SubtleReveal className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs font-mono uppercase tracking-[0.22em] text-[#E2D5BE] mb-4">
            Contact
          </div>
          <h2 className="text-3xl sm:text-5xl font-normal tracking-[-0.025em] text-[#F3EFE6] leading-[1.1] mb-4">
            Let’s build{' '}
            <span className="font-serif-editorial italic text-[#E2D5BE]">
              what’s next.
            </span>
          </h2>
          <p className="text-base text-[#A39E93] leading-[1.75]">
            Available for Senior UI &amp; UX / Product Design roles and enterprise SaaS initiatives.
          </p>
        </SubtleReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 5 Columns: Minimalist Contact Card */}
          <SubtleReveal className="lg:col-span-5 bg-[#0B0F19]/75 backdrop-blur-2xl rounded-3xl border border-white/[0.08] p-8 sm:p-10 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#A39E93] mb-2">
                  Direct Email
                </div>
                {isEditing ? (
                  <input
                    type="email"
                    value={designerInfo.email}
                    onChange={(e) =>
                      onUpdateDesignerInfo({ email: e.target.value })
                    }
                    aria-label="Contact email address"
                    className="w-full text-sm font-mono text-[#F3EFE6] bg-[#07090E] border border-[#D4C5A9]/50 rounded px-3 py-2"
                  />
                ) : (
                  <div className="text-lg font-normal text-[#F3EFE6] break-all">
                    {designerInfo.email}
                  </div>
                )}
              </div>

              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#A39E93] mb-1.5">
                  Phone &amp; Location
                </div>
                <div className="text-base text-[#F3EFE6]">
                  {designerInfo.phone}
                </div>
                <div className="text-sm text-[#A39E93] mt-0.5">
                  {designerInfo.location}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E2D5BE] hover:bg-[#F3EFE6] text-[#07090E] text-xs font-mono font-semibold transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${designerInfo.email}`}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-xs font-mono text-[#F3EFE6] transition-colors"
                >
                  <span>Mail App</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-white/[0.06] flex flex-wrap items-center gap-5 text-xs font-mono text-[#E2D5BE]">
              <a
                href={designerInfo.social.behance}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#F3EFE6] transition-colors"
              >
                <span>Behance</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={designerInfo.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#F3EFE6] transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={designerInfo.social.medium}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#F3EFE6] transition-colors"
              >
                <span>Medium</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </SubtleReveal>

          {/* Right 7 Columns: Clean, Uncluttered Message Form */}
          <SubtleReveal
            delay={0.05}
            className="lg:col-span-7 bg-[#0B0F19]/75 backdrop-blur-2xl rounded-3xl border border-white/[0.08] p-8 sm:p-10"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#E2D5BE]/15 border border-[#E2D5BE]/40 text-[#E2D5BE] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-normal text-[#F3EFE6]">
                  Message ready for{' '}
                  <span className="font-serif-editorial italic text-[#E2D5BE]">
                    {designerInfo.name}
                  </span>
                </h3>
                <p className="text-sm text-[#A39E93] max-w-md leading-relaxed">
                  Click below to open your email client with your message pre-filled, or send another note.
                </p>
                <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`mailto:${designerInfo.email}?subject=${encodeURIComponent(
                      `Portfolio Inquiry from ${name}`
                    )}&body=${encodeURIComponent(
                      `Name: ${name}\nEmail: ${email}\n\n${message}`
                    )}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E2D5BE] text-[#07090E] text-xs font-mono font-semibold hover:bg-[#F3EFE6] transition-colors"
                  >
                    <span>Send via Email</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="px-5 py-3 rounded-full bg-white/[0.05] border border-white/[0.1] text-xs font-mono text-[#A39E93] hover:text-[#F3EFE6] cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-wider text-[#A39E93] mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-2xl bg-[#07090E]/80 border border-white/[0.08] text-sm text-[#F3EFE6] placeholder:text-[#A39E93]/40 focus:outline-none focus:border-[#E2D5BE]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-[#A39E93] mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-2xl bg-[#07090E]/80 border border-white/[0.08] text-sm text-[#F3EFE6] placeholder:text-[#A39E93]/40 focus:outline-none focus:border-[#E2D5BE]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-[#A39E93] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Tell me about the role or project..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-2xl bg-[#07090E]/80 border border-white/[0.08] text-sm text-[#F3EFE6] placeholder:text-[#A39E93]/40 focus:outline-none focus:border-[#E2D5BE] leading-relaxed"
                  />
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#E2D5BE] hover:bg-[#F3EFE6] text-[#07090E] text-sm font-semibold transition-all shadow-[0_0_25px_rgba(226,213,190,0.2)] cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </SubtleReveal>
        </div>
      </div>
    </section>
  );
};
