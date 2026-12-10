import React, { useState } from 'react';
import { Copy, Check, Mail, ArrowUp, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactFooterProps {
  onNavigateSection?: (sectionId: string) => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ onNavigateSection }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [scope, setScope] = useState('Enterprise UX/UI & Dashboard Redesign');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setFormError('Please enter your name and a brief overview of your project.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry: ${scope}${company ? ` — ${company}` : ''}`,
  )}&body=${encodeURIComponent(`Hi Sonam,\n\nName: ${name}\nOrganization: ${company}\n\n${message}`)}`;

  return (
    <>
      <section
        id="contact"
        className="relative overflow-hidden py-16 md:py-24 bg-[#0B0F19] text-white"
      >
        {/* Dimensional Architectural Grid + Ambient Studio Glow */}
        <div className="absolute inset-0 bg-grid-dark pointer-events-none" aria-hidden="true" />
        <div
          className="absolute -bottom-24 -left-24 w-[460px] h-[460px] rounded-full bg-[#2563EB]/20 blur-[120px] pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute top-0 right-0 w-[440px] h-[440px] rounded-full bg-[#6366F1]/18 blur-[120px] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Direct Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-sm font-semibold text-[#60A5FA] mb-2">
                  Collaboration &amp; Consulting
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white">
                  Let’s build clear, resilient enterprise products together
                </h2>
                <p className="mt-4 text-sm md:text-base text-slate-300 leading-relaxed">
                  Available for senior UX/UI consulting, design system governance, enterprise
                  dashboard modernization, and React/Next.js front-end engineering engagements.
                </p>
              </div>

              <div className="pt-5 border-t border-white/10 space-y-5">
                <div>
                  <p className="text-xs font-medium text-slate-400">Direct Email</p>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-2 text-base font-semibold text-white hover:text-[#60A5FA] transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
                      {PROFILE.email}
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-white/10 hover:bg-white/15 border border-white/15 rounded-lg transition-colors cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
                          Email Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-400">Core Engagement Domains</p>
                  <p className="mt-1.5 text-sm text-slate-200 leading-relaxed">
                    Enterprise SaaS · Sustainability &amp; Compliance · Travel Tech · Industrial
                    IoT · Consumer Electronics · Salesforce Lightning (SLDS)
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Crisp Elevated Inquiry Card */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-white/15 bg-white text-slate-900 shadow-2xl shadow-black/40 p-6 sm:p-8">
                {submitted ? (
                  <div className="space-y-4 py-4">
                    <div className="inline-flex items-center gap-2 text-emerald-700 font-semibold text-sm">
                      <Check className="w-4 h-4" aria-hidden="true" />
                      Inquiry Prepared
                    </div>
                    <h3 className="font-display text-2xl font-bold text-slate-900">
                      Thank you, {name}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Your project brief for <strong>{scope}</strong> is ready. Send it directly
                      via your email client or reset to edit your note.
                    </p>
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#2563EB] to-[#4F46E5] hover:from-[#3B82F6] hover:to-[#6366F1] rounded-lg transition-all"
                      >
                        <Send className="w-4 h-4" aria-hidden="true" />
                        Open in Email Client
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setCompany('');
                          setMessage('');
                        }}
                        className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 bg-slate-100 rounded-lg transition-colors cursor-pointer"
                      >
                        Draft Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g., Priya Nair"
                          required
                          className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-company"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Organization / Team
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="e.g., Expedia Group, FSC, HP"
                          className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-scope"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Engagement Focus
                      </label>
                      <select
                        id="contact-scope"
                        value={scope}
                        onChange={(e) => setScope(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:bg-white focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
                      >
                        <option>Enterprise UX/UI &amp; Dashboard Redesign</option>
                        <option>React.js / Next.js Front-End Architecture</option>
                        <option>Design System &amp; SLDS Governance</option>
                        <option>GenAI &amp; n8n Design-Ops Automation</option>
                        <option>Full-Time / Senior Consultant Opportunity</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Project Context or Role Details
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share timeline, product scope, or team requirements..."
                        required
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 resize-y"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs font-medium text-rose-700">
                        {formError}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <span className="text-xs text-slate-500">
                        Direct response via {PROFILE.email}
                      </span>

                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#2563EB] to-[#4F46E5] hover:from-[#3B82F6] hover:to-[#6366F1] rounded-lg shadow-md shadow-blue-600/20 transition-all cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Prepare Inquiry
                        <Send className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Minimal Dark Footer */}
      <footer className="bg-[#070A12] border-t border-white/10 py-8 no-print">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © 2026 {PROFILE.name} · {PROFILE.title}
          </p>

          <div className="flex items-center gap-6">
            <a
              href="#work"
              onClick={(e) => {
                if (onNavigateSection) {
                  e.preventDefault();
                  onNavigateSection('work');
                }
              }}
              className="hover:text-white transition-colors"
            >
              Work
            </a>
            <a
              href="#competencies"
              onClick={(e) => {
                if (onNavigateSection) {
                  e.preventDefault();
                  onNavigateSection('competencies');
                }
              }}
              className="hover:text-white transition-colors"
            >
              Competencies
            </a>
            <a
              href="#experience"
              onClick={(e) => {
                if (onNavigateSection) {
                  e.preventDefault();
                  onNavigateSection('experience');
                }
              }}
              className="hover:text-white transition-colors"
            >
              Experience
            </a>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1 text-slate-200 hover:text-white font-medium transition-colors"
            >
              Back to top
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};
