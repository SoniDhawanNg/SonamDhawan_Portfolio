import React, { useState } from 'react';
import { ArrowDownRight, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-[#F7F9FF] via-[#FDFBFF] to-[#F2FBF8] text-slate-900 pt-12 pb-16 md:pt-16 md:pb-20 border-b border-slate-200/80"
    >
      {/* Architectural Grid Texture */}
      <div className="absolute inset-0 bg-grid-light pointer-events-none" aria-hidden="true" />

      {/* Peaceful Colorful Lighting & Soft Aurora Washes */}
      <div
        className="absolute -top-36 -left-24 w-[560px] h-[560px] rounded-full bg-gradient-to-br from-sky-300/45 via-blue-200/35 to-transparent blur-[100px] animate-aurora pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -top-20 right-0 w-[540px] h-[540px] rounded-full bg-gradient-to-bl from-violet-300/45 via-fuchsia-200/30 to-transparent blur-[110px] animate-aurora pointer-events-none"
        style={{ animationDelay: '3s' }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-1/3 w-[520px] h-[380px] rounded-full bg-gradient-to-tr from-emerald-200/45 via-teal-200/30 to-transparent blur-[105px] animate-aurora pointer-events-none"
        style={{ animationDelay: '6s' }}
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 -right-24 w-[420px] h-[420px] rounded-full bg-gradient-to-tl from-amber-200/45 via-rose-200/30 to-transparent blur-[100px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Soft Diagonal Sunbeam Lighting Streaks */}
      <div
        className="absolute inset-0 pointer-events-none opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(125deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0) 36%, rgba(167,139,250,0.12) 56%, rgba(56,189,248,0.12) 78%, rgba(255,255,255,0.5) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy */}
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-7 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-sm font-semibold text-[#4F46E5] tracking-tight mb-4">
                {PROFILE.title}
              </p>

              <h1 className="font-display font-bold tracking-tight text-slate-900 text-[clamp(2.25rem,4.1vw,3.65rem)] leading-[1.07] max-w-2xl">
                Designing intuitive enterprise systems,{' '}
                <span className="bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#0D9488] bg-clip-text text-transparent">
                  engineered in production React.
                </span>
              </h1>

              <p className="mt-6 text-base md:text-[17px] leading-[1.7] text-slate-700 max-w-2xl">
                {PROFILE.heroSubcopy}
              </p>

              <p className="mt-4 text-sm leading-[1.7] text-slate-600 max-w-xl">
                {PROFILE.objective}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#7C3AED] hover:from-[#1D4ED8] hover:to-[#6D28D9] rounded-xl shadow-lg shadow-indigo-500/25 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
              >
                Explore Case Studies
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-800 bg-white/80 hover:bg-white border border-slate-200/90 backdrop-blur-md rounded-xl shadow-xs transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <FileText className="w-4 h-4 text-[#4F46E5]" aria-hidden="true" />
                View Resume Summary
              </button>
            </div>
          </motion.div>

          {/* Right Column: Luminous Peaceful Rainbow-Lit Portrait Frame */}
          <div className="lg:col-span-5 relative flex">
            <div
              className="absolute -inset-3 rounded-[30px] bg-gradient-to-tr from-sky-300/55 via-violet-300/55 to-amber-200/55 blur-2xl opacity-85 pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative w-full h-[390px] sm:h-[450px] lg:h-full min-h-[430px] rounded-3xl p-2.5 bg-white/75 border border-white backdrop-blur-xl shadow-2xl shadow-indigo-950/10">
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-slate-100">
                {!imgError ? (
                  <img
                    src={PROFILE.portraitPath}
                    alt="Portrait of Sonam Dhawan, Senior UX/UI Designer and Front-End Developer"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 to-teal-50 p-8 text-center">
                    <span className="font-display text-3xl font-bold text-slate-800">SD</span>
                    <span className="mt-2 text-sm text-slate-600">{PROFILE.name}</span>
                  </div>
                )}

                {/* Measured Frosted Overlay Scrim */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/50 to-transparent p-6 pt-20 text-white">
                  <p className="font-display text-xl font-semibold leading-tight tracking-tight">
                    {PROFILE.name}
                  </p>
                  <p className="text-xs text-slate-100 mt-1">
                    12+ Years Experience · UX Architecture, SLDS &amp; React Engineering
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Luminous Glass Proof Cards Directly Below Split */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HERO_METRICS.map((item, idx) => {
            const cardTints = [
              'from-blue-500/8 to-sky-500/8 border-blue-200/70',
              'from-violet-500/8 to-fuchsia-500/8 border-violet-200/70',
              'from-emerald-500/8 to-teal-500/8 border-emerald-200/70',
              'from-amber-500/8 to-rose-500/8 border-amber-200/70',
            ];
            const valueColors = [
              'text-[#2563EB]',
              'text-[#7C3AED]',
              'text-[#059669]',
              'text-[#D97706]',
            ];
            return (
              <div
                key={item.value}
                className={`rounded-2xl bg-gradient-to-br ${cardTints[idx % cardTints.length]} bg-white/80 backdrop-blur-md border p-5 shadow-sm hover:shadow-md transition-all`}
              >
                <p
                  className={`font-display text-2xl font-bold tracking-tight tabular-nums ${valueColors[idx % valueColors.length]}`}
                >
                  {item.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900">{item.label}</p>
                <p className="mt-0.5 text-xs text-slate-600">{item.context}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
