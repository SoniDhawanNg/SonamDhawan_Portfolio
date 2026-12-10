import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { ProjectCaseStudy } from '../data/portfolioData';
import { ProjectPreview } from './ProjectPreviews';

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

type ModalTab = 'overview' | 'demo' | 'process';

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');

  useEffect(() => {
    setActiveTab('overview');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate('next');
      if (e.key === 'ArrowLeft') onNavigate('prev');
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl border border-zinc-200 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="px-6 py-5 border-b border-zinc-200 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 mb-1.5">
              <span className="font-mono font-medium text-zinc-800">{project.index}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-zinc-900">{project.client}</span>
              <span aria-hidden="true">·</span>
              <span>{project.role}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.timeframe}</span>
            </div>
            <h2
              id="case-study-title"
              className="font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-900"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study modal"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="px-6 py-3 bg-[#FAFAFA] border-b border-zinc-200 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-1 bg-zinc-200/60 p-1 rounded-lg">
            {(
              [
                { id: 'overview', label: 'Overview & Outcomes' },
                { id: 'demo', label: 'Interactive Prototype' },
                { id: 'process', label: 'UX Process & Stack' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-white text-zinc-900 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="text-xs text-zinc-500">
            Representative Portfolio Demo · Press ESC to close
          </span>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {activeTab === 'overview' && (
            <>
              <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">{project.summary}</p>

              {/* Quantitative Outcomes Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-5 border-y border-zinc-200">
                {project.outcomes.map((o) => (
                  <div key={o.metric}>
                    <p className="font-display text-2xl font-bold text-[#2563EB] tabular-nums">
                      {o.metric}
                    </p>
                    <p className="mt-1 text-xs text-zinc-600 leading-snug">{o.label}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h3 className="font-display text-base font-semibold text-zinc-900">
                    Business &amp; UX Challenge
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">{project.challenge}</p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-base font-semibold text-zinc-900">
                    Architecture &amp; Execution
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">{project.approach}</p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('demo')}
                  className="px-4 py-2 text-xs font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer"
                >
                  Open Interactive UI Prototype
                </button>
              </div>
            </>
          )}

          {activeTab === 'demo' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <p className="text-sm text-zinc-600">
                  Use the controls inside the prototype below to test state transitions, filters,
                  or responsive views.
                </p>
                <span className="text-xs font-mono text-zinc-500">Live React Component</span>
              </div>

              <div className="min-h-[300px]">
                <ProjectPreview type={project.previewType} interactive={true} />
              </div>
            </div>
          )}

          {activeTab === 'process' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-display text-base font-semibold text-zinc-900 mb-3">
                  Key Deliverables
                </h3>
                <ul className="space-y-2.5">
                  {project.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-700">
                      <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-base font-semibold text-zinc-900 mb-3">
                  Technology &amp; Methods
                </h3>
                <p className="text-sm text-zinc-700 leading-relaxed">
                  {project.stack.join(' · ')}
                </p>

                <div className="mt-6 pt-5 border-t border-zinc-200">
                  <p className="text-xs font-medium text-zinc-500 mb-1">Delivery Standards</p>
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    WCAG AA contrast &amp; keyboard navigation, component-level specification parity,
                    and cross-functional QA sign-off within Agile sprints.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        <div className="px-6 py-4 bg-[#FAFAFA] border-t border-zinc-200 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('prev')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-700 hover:text-zinc-900 hover:bg-zinc-200/60 rounded-lg transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            Previous Case Study
          </button>

          <button
            type="button"
            onClick={() => onNavigate('next')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-700 hover:text-zinc-900 hover:bg-zinc-200/60 rounded-lg transition-colors cursor-pointer"
          >
            Next Case Study
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
