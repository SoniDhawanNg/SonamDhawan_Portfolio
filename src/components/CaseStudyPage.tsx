import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
} from 'lucide-react';
import { ProjectCaseStudy } from '../data/portfolioData';
import { ProjectPreview } from './ProjectPreviews';
import { WireframeBlueprint } from './WireframeBlueprint';

interface CaseStudyPageProps {
  project: ProjectCaseStudy;
  initialFocus?: 'overview' | 'prototype';
  onBack: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({
  project,
  initialFocus = 'overview',
  onBack,
  onNavigate,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  useEffect(() => {
    setHeroImgFailed(false);
    if (initialFocus === 'prototype') {
      const el = document.getElementById('figma-prototype-stage');
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project.id, initialFocus]);

  const scrollToPrototype = () => {
    const el = document.getElementById('figma-prototype-stage');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article className="bg-[#FAFAFA] text-slate-900 min-h-screen">
      {/* Case Study Top Context Bar */}
      <div className="bg-white border-b border-slate-200/80">
        <div className="max-w-[1140px] mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-[#2563EB] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Selected Case Studies
          </button>

          <button
            type="button"
            onClick={scrollToPrototype}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-[#2563EB] to-[#4F46E5] hover:from-[#1D4ED8] hover:to-[#4338CA] rounded-lg shadow-xs transition-all cursor-pointer whitespace-nowrap shrink-0"
          >
            Open Figma Prototype
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Case Study Hero Header */}
      <header className="bg-gradient-to-b from-white to-[#F3F6FB] border-b border-slate-200/80 py-12 md:py-16">
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
            <span className="font-mono font-semibold text-slate-800 tabular-nums">
              {project.index}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#2563EB]">{project.client}</span>
            <span aria-hidden="true">·</span>
            <span>{project.role}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.timeframe}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 max-w-4xl leading-[1.1]">
            {project.title}
          </h1>

          <p className="mt-5 text-base md:text-lg text-slate-600 leading-relaxed max-w-3xl">
            {project.summary}
          </p>

          {/* Hero Showcase Image */}
          <div className="mt-10 rounded-2xl overflow-hidden border border-slate-200/90 bg-white shadow-xl shadow-slate-900/5 aspect-video">
            {!heroImgFailed ? (
              <img
                src={project.imagePath}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-indigo-50 p-10 text-center">
                <Layers className="w-10 h-10 text-indigo-500 mb-3" aria-hidden="true" />
                <p className="font-display text-lg font-semibold text-slate-900">
                  {project.client}
                </p>
              </div>
            )}
          </div>

          {/* Quantified Outcomes Strip */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-slate-200">
            {project.outcomes.map((o) => (
              <div key={o.metric} className="bg-white rounded-xl border border-slate-200/90 p-5">
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#2563EB] tabular-nums">
                  {o.metric}
                </p>
                <p className="mt-1 text-sm text-slate-600 leading-snug">{o.label}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Main Case Study Narrative Sections */}
      <div className="max-w-[1140px] mx-auto px-6 py-14 md:py-20 space-y-16 md:space-y-20">
        {/* 01. Project Overview & Business Objectives */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums mb-1">01.</p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              Project Overview &amp; Business Objectives
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-6">
            <p className="text-base text-slate-700 leading-relaxed">{project.projectOverview}</p>

            <div className="rounded-2xl bg-white border border-slate-200/90 p-6 space-y-3">
              <h3 className="font-display text-base font-semibold text-slate-900">
                Core Business Objectives
              </h3>
              <ul className="space-y-2.5">
                {project.businessObjectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2
                      className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <hr className="border-slate-200" />

        {/* 02. Project Summary & Deliverables */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums mb-1">02.</p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              Project Summary
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-6">
            <p className="text-base text-slate-700 leading-relaxed">{project.summary}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.deliverables.map((item, idx) => (
                <div
                  key={item}
                  className="rounded-xl bg-white border border-slate-200/90 p-4 flex items-start gap-3"
                >
                  <span className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums mt-0.5">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-medium text-slate-800">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <hr className="border-slate-200" />

        {/* 03. Blockchain Technology & How the Platform Works */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums mb-1">03.</p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              {project.platformHeading}
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-6">
            <p className="text-base text-slate-700 leading-relaxed">{project.platformSummary}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.platformArchitecture.map((layer) => (
                <div
                  key={layer.step}
                  className="rounded-2xl bg-gradient-to-br from-[#0F172A] to-[#1E1B4B] text-white p-6 border border-slate-800"
                >
                  <p className="font-mono text-xs font-semibold text-[#7DD3FC] tabular-nums">
                    Stage {layer.step}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-white mt-1.5">
                    {layer.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{layer.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <hr className="border-slate-200" />

        {/* 04. Role & Responsibilities as a UX/UI Designer */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums mb-1">04.</p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              My Role &amp; Responsibilities as a UX/UI Designer
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-2xl bg-white border border-slate-200/90 p-6">
              <ul className="space-y-3">
                {project.designerResponsibilities.map((resp) => (
                  <li
                    key={resp}
                    className="text-sm sm:text-base text-slate-700 leading-relaxed flex items-start gap-2.5"
                  >
                    <span className="text-[#2563EB] select-none mt-0.5" aria-hidden="true">
                      •
                    </span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 pt-5 border-t border-slate-100 text-xs font-medium text-slate-500">
                Tools &amp; Stack: <span className="text-slate-800">{project.stack.join(' · ')}</span>
              </p>
            </div>
          </div>
        </section>

        <hr className="border-slate-200" />

        {/* 05. UX Research & Discovery */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums mb-1">05.</p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              UX Research &amp; Discovery
            </h2>
            <p className="mt-2 text-xs font-medium text-slate-500">
              {project.research.methods.join(' · ')}
            </p>
          </div>
          <div className="lg:col-span-8 space-y-5">
            <p className="text-base text-slate-700 leading-relaxed">
              {project.research.participantsSummary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.research.insights.map((insight, idx) => (
                <div
                  key={insight.title}
                  className="rounded-2xl bg-white border border-slate-200/90 p-5 space-y-2"
                >
                  <p className="font-mono text-xs font-semibold text-[#4F46E5] tabular-nums">
                    Insight 0{idx + 1}
                  </p>
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    {insight.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{insight.finding}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <hr className="border-slate-200" />

        {/* 06. Brainstorming, Ideation & Information Architecture */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums mb-1">06.</p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              Brainstorming &amp; Information Architecture
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-6">
            {/* How Might We Framing */}
            <div className="rounded-2xl bg-gradient-to-br from-[#EEF2FF] to-[#F0FDFA] border border-indigo-200/70 p-6">
              <p className="text-xs font-mono font-semibold text-[#4F46E5] mb-1.5">
                How Might We Statement
              </p>
              <p className="font-display text-lg sm:text-xl font-semibold text-slate-900 leading-snug">
                “{project.brainstorming.howMightWe}”
              </p>
            </div>

            {/* Explored Concepts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.brainstorming.concepts.map((concept) => (
                <div
                  key={concept.title}
                  className="rounded-2xl bg-white border border-slate-200/90 p-5 space-y-2"
                >
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    {concept.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{concept.rationale}</p>
                </div>
              ))}
            </div>

            {/* Information Architecture Tree */}
            <div className="rounded-2xl bg-white border border-slate-200/90 p-5">
              <p className="text-xs font-semibold text-slate-500 mb-3">
                Prioritized Information Architecture Structure
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.brainstorming.informationArchitecture.map((node, idx) => (
                  <div
                    key={node}
                    className="rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-3 flex items-center gap-3"
                  >
                    <span className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-medium text-slate-800">{node}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <hr className="border-slate-200" />

        {/* 07. User Journeys & Workflows */}
        <section className="space-y-8">
          <div>
            <p className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums mb-1">07.</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
              User Journeys &amp; Workflows
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {project.userJourneys.map((journey) => (
              <div
                key={journey.step}
                className="rounded-2xl bg-white border border-slate-200/90 p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <p className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                    {journey.step}
                  </p>
                  <div>
                    <p className="text-xs font-medium text-slate-400">User Action</p>
                    <p className="text-sm font-semibold text-slate-900 mt-0.5">
                      {journey.personaAction}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">System Touchpoint</p>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      {journey.systemTouchpoint}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <p className="text-xs font-medium text-emerald-700">{journey.outcome}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-slate-200" />

        {/* 08. Low-Fidelity Wireframes & Structural Blueprints */}
        <section className="space-y-8">
          <div>
            <p className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums mb-1">08.</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
              Low-Fidelity Wireframes &amp; Structural Blueprints
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
              Toggle between Desktop and Mobile wireframe structures to inspect layout hierarchy,
              grid proportions, and interaction zones prior to high-fidelity visual design.
            </p>
          </div>

          <WireframeBlueprint project={project} />
        </section>

        <hr className="border-slate-200" />

        {/* 09. UX Challenges & Design Solutions */}
        <section className="space-y-8">
          <div>
            <p className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums mb-1">09.</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
              UX Challenges &amp; Design Solutions
            </h2>
          </div>

          <div className="space-y-5">
            {project.challengesAndSolutions.map((pair, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-slate-200/90 p-6 grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-rose-700">Challenge 0{idx + 1}</p>
                  <p className="text-sm text-slate-700 leading-relaxed">{pair.challenge}</p>
                </div>
                <div className="space-y-1.5 md:border-l md:border-slate-200 md:pl-6">
                  <p className="text-xs font-semibold text-emerald-700">
                    Design Solution 0{idx + 1}
                  </p>
                  <p className="text-sm text-slate-800 leading-relaxed font-medium">
                    {pair.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-slate-200" />

        {/* 10. Key Screens, Features, Outcomes & Interactive Figma Prototype Stage */}
        <section id="figma-prototype-stage" className="space-y-8 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums mb-1">
                10.
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
                Key Screens, Features &amp; Interactive Figma Prototype
              </h2>
            </div>

            <a
              href={project.figmaPrototypeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:border-[#2563EB] hover:text-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Launch External Figma Link
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {project.keyFeatures.map((feat) => (
              <div key={feat.title} className="rounded-2xl bg-white border border-slate-200/90 p-5">
                <h3 className="font-display text-base font-semibold text-slate-900">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>

          {/* Interactive Figma Prototype Frame */}
          <div className="rounded-2xl bg-gradient-to-br from-[#EEF2FF] via-[#F5F3FF] to-[#ECFEFF] border border-indigo-200/70 p-5 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-mono text-[#4F46E5] font-semibold">
                  Interactive Prototype Stage · {project.client}
                </p>
                <p className="text-sm text-slate-700 mt-0.5">
                  Click the interactive tabs and controls inside the screen below to test states
                  and user flows.
                </p>
              </div>
            </div>

            <div className="min-h-[320px] shadow-xl rounded-xl">
              <ProjectPreview type={project.previewType} interactive={true} />
            </div>
          </div>
        </section>

        {/* Bottom Case Study Pagination */}
        <nav
          aria-label="Case study pagination"
          className="pt-8 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4"
        >
          <button
            type="button"
            onClick={() => onNavigate('prev')}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:text-slate-900 rounded-xl transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Previous Case Study
          </button>

          <button
            type="button"
            onClick={onBack}
            className="text-sm font-semibold text-[#2563EB] hover:underline cursor-pointer"
          >
            All Case Studies
          </button>

          <button
            type="button"
            onClick={() => onNavigate('next')}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:text-slate-900 rounded-xl transition-colors cursor-pointer"
          >
            Next Case Study
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </nav>
      </div>
    </article>
  );
};
