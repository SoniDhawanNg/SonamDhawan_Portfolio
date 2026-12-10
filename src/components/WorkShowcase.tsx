import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  ProjectCaseStudy,
  ProjectCategory,
} from '../data/portfolioData';
import { ProjectPreview } from './ProjectPreviews';

interface WorkShowcaseProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

const PREVIEW_BACKDROPS: Record<ProjectCaseStudy['previewType'], string> = {
  fsc: 'bg-gradient-to-br from-emerald-500/20 via-teal-500/15 to-cyan-500/20',
  yokogawa: 'bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950',
  expedia: 'bg-gradient-to-br from-blue-500/20 via-indigo-500/15 to-amber-500/20',
  slds: 'bg-gradient-to-br from-sky-500/20 via-blue-600/15 to-indigo-500/20',
  'samsung-hp': 'bg-gradient-to-br from-violet-500/20 via-fuchsia-500/10 to-rose-500/15',
  'n8n-genai': 'bg-gradient-to-br from-indigo-600/20 via-violet-600/15 to-emerald-500/20',
};

const CLIENT_ACCENT_TEXT: Record<ProjectCaseStudy['previewType'], string> = {
  fsc: 'text-emerald-700',
  yokogawa: 'text-blue-700',
  expedia: 'text-indigo-700',
  slds: 'text-sky-700',
  'samsung-hp': 'text-violet-700',
  'n8n-genai': 'text-indigo-700',
};

export const WorkShowcase: React.FC<WorkShowcaseProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Work');

  const filteredProjects =
    activeCategory === 'All Work'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#F3F6FB] py-16 md:py-24 border-b border-slate-200/80"
    >
      {/* Dimensional Dot Matrix & Soft Atmospheric Washes */}
      <div className="absolute inset-0 bg-dots-light pointer-events-none" aria-hidden="true" />
      <div
        className="absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-blue-400/12 blur-[110px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full bg-indigo-400/10 blur-[110px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">
        {/* Section Heading & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2563EB] mb-2">
              Selected Case Studies &amp; Demo Showcases
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
              Enterprise products built from user research to production code
            </h2>
            <p className="mt-3 text-sm md:text-base text-slate-600 leading-relaxed">
              Interactive representative project demos across FSC, Yokogawa, Expedia Group,
              BlueStar, Samsung, and HP. Click any showcase to inspect the UX architecture and
              live UI prototype.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex items-center gap-1 p-1.5 bg-white/90 backdrop-blur-sm border border-slate-200/90 rounded-xl shadow-xs overflow-x-auto max-w-full shrink-0"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Showcase Grid */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-xs">
            <p className="text-sm text-slate-600">No case studies match this category yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => {
              const isAll = activeCategory === 'All Work';
              const isLeadBento = isAll && idx === 0;
              const isWideClosingBento = isAll && idx === filteredProjects.length - 1;

              const spanClasses = isLeadBento
                ? 'md:col-span-2 lg:col-span-2'
                : isWideClosingBento
                  ? 'md:col-span-2 lg:col-span-3'
                  : 'col-span-1';

              return (
                <article
                  key={project.id}
                  className={`${spanClasses} group rounded-2xl border border-slate-200/90 bg-white shadow-sm hover:shadow-xl hover:shadow-slate-900/5 hover:-translate-y-1 transition-all duration-200 overflow-hidden flex flex-col`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className={`w-full h-full text-left p-5 sm:p-6 flex flex-col justify-between gap-6 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2563EB] ${
                      isWideClosingBento ? 'lg:grid lg:grid-cols-12 lg:items-center lg:gap-8' : ''
                    }`}
                  >
                    {/* Vibrant Studio Gradient Stage for Preview */}
                    <div
                      className={`${
                        isWideClosingBento ? 'lg:col-span-6 lg:order-2' : 'w-full'
                      } ${
                        isLeadBento ? 'min-h-[265px]' : 'min-h-[235px]'
                      } rounded-xl p-3.5 sm:p-4 flex items-stretch ${
                        PREVIEW_BACKDROPS[project.previewType]
                      }`}
                    >
                      <div className="w-full rounded-xl shadow-md transition-transform duration-200 group-hover:scale-[1.01]">
                        <ProjectPreview type={project.previewType} interactive={false} />
                      </div>
                    </div>

                    {/* Text Content */}
                    <div
                      className={`${
                        isWideClosingBento ? 'lg:col-span-6 lg:order-1' : ''
                      } flex flex-col justify-between gap-4 flex-1`}
                    >
                      <div>
                        {/* Unboxed Metadata Kicker */}
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
                          <span className="font-mono tabular-nums text-slate-800 font-semibold">
                            {project.index}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={`font-semibold ${CLIENT_ACCENT_TEXT[project.previewType]}`}
                          >
                            {project.client}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.category}</span>
                          {project.isDemoPlaceholder && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#2563EB] font-medium">Interactive Demo</span>
                            </>
                          )}
                        </div>

                        <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-slate-900 group-hover:text-[#2563EB] transition-colors">
                          {project.title}
                        </h3>

                        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3">
                          {project.summary}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                        <p className="text-xs font-medium text-slate-500 truncate">
                          {project.stack.slice(0, 4).join(' · ')}
                        </p>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 group-hover:text-[#2563EB] whitespace-nowrap shrink-0">
                          Inspect Case Study
                          <ArrowUpRight
                            className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
