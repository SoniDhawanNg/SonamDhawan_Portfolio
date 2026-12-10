import React from 'react';
import { Layers, Code2, Sparkles, Users } from 'lucide-react';
import { COMPETENCY_PILLARS } from '../data/portfolioData';

const PILLAR_THEMES = [
  {
    icon: Layers,
    numberColor: 'text-[#7DD3FC]',
    iconBg: 'bg-[#38BDF8]/15 border-[#38BDF8]/35 text-[#7DD3FC]',
    bulletColor: 'text-[#7DD3FC]',
  },
  {
    icon: Code2,
    numberColor: 'text-[#6EE7B7]',
    iconBg: 'bg-[#10B981]/15 border-[#34D399]/35 text-[#6EE7B7]',
    bulletColor: 'text-[#6EE7B7]',
  },
  {
    icon: Sparkles,
    numberColor: 'text-[#DDD6FE]',
    iconBg: 'bg-[#A78BFA]/20 border-[#C4B5FD]/35 text-[#DDD6FE]',
    bulletColor: 'text-[#DDD6FE]',
  },
  {
    icon: Users,
    numberColor: 'text-[#FDE68A]',
    iconBg: 'bg-[#F59E0B]/15 border-[#FBBF24]/35 text-[#FDE68A]',
    bulletColor: 'text-[#FDE68A]',
  },
];

export const CompetenciesSection: React.FC = () => {
  return (
    <section
      id="competencies"
      className="relative overflow-hidden py-16 md:py-24 bg-gradient-to-br from-[#1A1646] via-[#2C1E63] to-[#0F2F4A] text-white border-b border-white/15"
    >
      {/* Dimensional Grid Texture + Trendy Multi-Hue Mesh Glows */}
      <div className="absolute inset-0 bg-grid-dark pointer-events-none" aria-hidden="true" />
      <div
        className="absolute -top-28 -left-16 w-[520px] h-[440px] rounded-full bg-[#7C3AED]/30 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 right-0 w-[480px] h-[440px] rounded-full bg-[#06B6D4]/22 blur-[125px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 left-1/3 w-[460px] h-[360px] rounded-full bg-[#EC4899]/18 blur-[125px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#7DD3FC] mb-2">
            Core Competencies &amp; Toolchain
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white">
            Bridging user-centered design systems with production engineering
          </h2>
          <p className="mt-3 text-sm md:text-base text-indigo-100/85 leading-relaxed">
            A hybrid skill set built over 12+ years—combining research-backed UX architecture,
            WCAG accessibility, Salesforce Lightning &amp; React engineering, and GenAI + n8n
            delivery automation.
          </p>
        </div>

        {/* Elevated Glassmorphic 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COMPETENCY_PILLARS.map((pillar, index) => {
            const theme = PILLAR_THEMES[index % PILLAR_THEMES.length];
            const Icon = theme.icon;

            return (
              <div
                key={pillar.number}
                className="rounded-2xl bg-white/[0.08] backdrop-blur-xl border border-white/15 shadow-xl shadow-indigo-950/25 p-7 sm:p-8 hover:bg-white/[0.12] hover:border-white/25 transition-all duration-200"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-baseline gap-2.5">
                    <span className={`font-mono text-sm font-semibold tabular-nums ${theme.numberColor}`}>
                      {pillar.number}
                    </span>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                      {pillar.title}
                    </h3>
                  </div>

                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${theme.iconBg}`}
                    aria-hidden="true"
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <p className="mt-3 text-sm text-indigo-100/80 leading-relaxed">
                  {pillar.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-white/15 pt-5">
                  {pillar.items.map((item) => (
                    <li key={item} className="text-sm text-white/95 flex items-start gap-2.5">
                      <span className={`select-none ${theme.bulletColor}`} aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
