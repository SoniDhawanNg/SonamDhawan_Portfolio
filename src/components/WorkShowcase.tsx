import React, { useState } from 'react';
import { ExternalLink, Layers } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  ProjectCaseStudy,
  ProjectCategory,
} from '../data/portfolioData';

interface WorkShowcaseProps {
  onOpenCaseStudy: (project: ProjectCaseStudy, focusSection?: 'overview' | 'prototype') => void;
}

const CLIENT_ACCENT_TEXT: Record<ProjectCaseStudy['previewType'], string> = {
  fsc: 'text-emerald-700',
  yokogawa: 'text-blue-700',
  expedia: 'text-indigo-700',
  slds: 'text-sky-700',
  'samsung-hp': 'text-violet-700',
  'n8n-genai': 'text-indigo-700',
};

export const WorkShowcase: React.FC<WorkShowcaseProps> = ({ onOpenCaseStudy }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Work');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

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
              Representative project showcases across FSC, Yokogawa, Expedia Group, BlueStar,
              Samsung, and HP. Select any project to read the full case study or launch its Figma
              prototype.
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

              const imageFailed = !!failedImages[project.id];

              return (
                <article
                  key={project.id}
                  className={`${spanClasses} group rounded-2xl border border-slate-200/90 bg-white shadow-sm hover:shadow-xl hover:shadow-slate-900/5 hover:-translate-y-1 transition-all duration-200 overflow-hidden flex flex-col`}
                >
                  <div
                    className={`w-full h-full p-5 sm:p-6 flex flex-col justify-between gap-6 ${
                      isWideClosingBento ? 'lg:grid lg:grid-cols-12 lg:items-center lg:gap-8' : ''
                    }`}
                  >
                    {/* Showcase Project Image (Clicks through to Case Study Page) */}
                    <a
                      href={`#case-study/${project.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenCaseStudy(project, 'overview');
                      }}
                      aria-label={`Read full case study: ${project.title}`}
                      className={`${
                        isWideClosingBento ? 'lg:col-span-6 lg:order-2' : 'w-full'
                      } block relative aspect-video rounded-xl overflow-hidden bg-slate-100 border border-slate-200/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]`}
                    >
                      {!imageFailed ? (
                        <img
                          src={project.imagePath}
                          alt={project.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-indigo-50 p-6 text-center">
                          <Layers className="w-7 h-7 text-indigo-500 mb-2" aria-hidden="true" />
                          <p className="text-xs font-semibold text-slate-800">{project.client}</p>
                        </div>
                      )}
                    </a>

                    {/* Card Details + Single Primary CTA Button */}
                    <div
                      className={`${
                        isWideClosingBento ? 'lg:col-span-6 lg:order-1' : ''
                      } flex flex-col justify-between gap-5 flex-1`}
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
                        </div>

                        <a
                          href={`#case-study/${project.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onOpenCaseStudy(project, 'overview');
                          }}
                          className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                        >
                          <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-slate-900 group-hover:text-[#2563EB] transition-colors">
                            {project.title}
                          </h3>
                        </a>

                        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3">
                          {project.summary}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                        <p className="text-xs font-medium text-slate-500 truncate max-w-[200px] sm:max-w-[240px]">
                          {project.stack.slice(0, 3).join(' · ')}
                        </p>

                        {/* Single CTA Button for Open Figma Prototype */}
                        <button
                          type="button"
                          onClick={() => onOpenCaseStudy(project, 'prototype')}
                          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-[#2563EB] to-[#4F46E5] hover:from-[#1D4ED8] hover:to-[#4338CA] rounded-lg shadow-xs transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                        >
                          Open Figma Prototype
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
