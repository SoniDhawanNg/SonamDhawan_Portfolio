import React, { useEffect, useState } from 'react';
import { X, Printer, Copy, Check } from 'lucide-react';
import { COMPETENCY_PILLARS, EXPERIENCE_HISTORY, PROFILE } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyText = async () => {
    const plainResume = [
      `${PROFILE.name} — ${PROFILE.title}`,
      `Email: ${PROFILE.email}`,
      '',
      'OBJECTIVE',
      PROFILE.objective,
      '',
      'CORE COMPETENCIES',
      ...COMPETENCY_PILLARS.map((p) => `${p.title}: ${p.items.join(', ')}`),
      '',
      'PROFESSIONAL EXPERIENCE',
      ...EXPERIENCE_HISTORY.flatMap((exp) => [
        `${exp.role} — ${exp.company} (${exp.period}) | Clients: ${exp.clients}`,
        ...exp.highlights.map((h) => `- ${h}`),
        '',
      ]),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(plainResume);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] bg-white rounded-2xl border border-zinc-200 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-zinc-200 flex items-center justify-between gap-4 no-print">
          <div>
            <h2 id="resume-modal-title" className="font-display text-lg font-bold text-zinc-900">
              Curriculum Vitae Summary
            </h2>
            <p className="text-xs text-zinc-500">
              {PROFILE.name} · {PROFILE.yearsExperience} Experience
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyText}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:text-zinc-900 bg-zinc-100 hover:bg-zinc-200/70 rounded-lg transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  Copy Text
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              Print / PDF
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-7 text-sm text-zinc-700">
          <div className="border-b border-zinc-200 pb-5">
            <h3 className="font-display text-2xl font-bold text-zinc-900">{PROFILE.name}</h3>
            <p className="text-sm font-medium text-[#2563EB] mt-0.5">{PROFILE.title}</p>
            <p className="text-xs text-zinc-500 mt-1">
              {PROFILE.email} · {PROFILE.yearsExperience} Experience · {PROFILE.projectsDelivered}{' '}
              · {PROFILE.globalClients}
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-zinc-900 mb-2">
              Professional Objective
            </h4>
            <p className="leading-relaxed text-zinc-600">{PROFILE.objective}</p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-zinc-900 mb-3">
              Core Competencies
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {COMPETENCY_PILLARS.map((pillar) => (
                <div key={pillar.number} className="border border-zinc-200 rounded-xl p-4">
                  <p className="font-semibold text-zinc-900 mb-1.5">{pillar.title}</p>
                  <p className="text-xs text-zinc-600 leading-relaxed">{pillar.items.join(' · ')}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-zinc-900 mb-3">
              Experience Ledger
            </h4>
            <div className="space-y-5">
              {EXPERIENCE_HISTORY.map((exp) => (
                <div key={exp.id} className="border-b border-zinc-100 pb-4 last:border-b-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-zinc-900">
                      {exp.role} — {exp.company}
                    </p>
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#2563EB] mt-0.5">
                    Clients: {exp.clients}
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-zinc-600">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span aria-hidden="true">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
