import React, { useState } from 'react';
import { ChevronDown, ChevronUp, FileText } from 'lucide-react';
import { EXPERIENCE_HISTORY } from '../data/portfolioData';

interface ExperienceSectionProps {
  onOpenResume: () => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ onOpenResume }) => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'orange-mantra': true,
    infogain: true,
    techtree: false,
  });

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experience"
      className="relative overflow-hidden py-16 md:py-24 bg-white border-b border-slate-200/80"
    >
      {/* Subtle Top Atmospheric Gradient Wash */}
      <div
        className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#F3F6FB] to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Summary Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div>
              <p className="text-sm font-semibold text-[#2563EB] mb-2">Professional Experience</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
                12+ years across global enterprise consulting and product teams
              </h2>
              <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                From visual design at TechTree (IRCTC) to 9 years leading enterprise UI
                consulting at Infogain (Yokogawa, Expedia Group, BlueStar, Samsung) and AI-driven
                Next.js architecture at Orange Mantra (FSC).
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-slate-900 hover:bg-[#2563EB] rounded-xl shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              Open Full CV Summary
            </button>
          </div>

          {/* Right Elevated Career Cards */}
          <div className="lg:col-span-8 space-y-6">
            {EXPERIENCE_HISTORY.map((exp, idx) => {
              const isExpanded = !!expandedIds[exp.id];
              const visibleHighlights = isExpanded ? exp.highlights : exp.highlights.slice(0, 2);

              return (
                <article
                  key={exp.id}
                  className="rounded-2xl border border-slate-200/90 bg-[#F8FAFC] hover:bg-white hover:shadow-lg hover:shadow-slate-900/5 transition-all duration-200 p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200/80">
                    <div>
                      <p className="font-mono text-xs font-medium text-[#2563EB] tabular-nums">
                        0{idx + 1} · {exp.period}
                      </p>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                        {exp.role}
                      </h3>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="text-sm font-semibold text-slate-900">{exp.company}</p>
                      <p className="text-xs text-slate-600 mt-0.5">Clients: {exp.clients}</p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-slate-700 leading-relaxed font-medium">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {visibleHighlights.map((point) => (
                      <li
                        key={point}
                        className="text-sm text-slate-600 leading-relaxed flex items-start gap-2.5"
                      >
                        <span className="text-[#2563EB] select-none mt-0.5" aria-hidden="true">
                          •
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.highlights.length > 2 && (
                    <button
                      type="button"
                      onClick={() => toggleExpand(exp.id)}
                      aria-expanded={isExpanded}
                      className="mt-5 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-800 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors cursor-pointer"
                    >
                      {isExpanded ? (
                        <>
                          Show fewer details
                          <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          Read all {exp.highlights.length} responsibilities
                          <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
