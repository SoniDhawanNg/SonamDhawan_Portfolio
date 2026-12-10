import React from 'react';
import { CLIENT_ROSTER } from '../data/portfolioData';

export const ClientRibbon: React.FC = () => {
  const repeatedClients = [...CLIENT_ROSTER, ...CLIENT_ROSTER];

  return (
    <section
      aria-label="Enterprise Client Experience"
      className="py-7 bg-gradient-to-r from-[#0F172A] via-[#1E1B4B] to-[#0F172A] border-b border-white/10 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-6 mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <p className="text-xs font-medium text-slate-300">
          Trusted across global enterprise engagements &amp; domain showcases
        </p>
        <p className="text-xs font-mono text-[#60A5FA] tabular-nums">2013 – 2026</p>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-10 px-6">
          {repeatedClients.map((client, idx) => (
            <div key={`${client}-${idx}`} className="flex items-center gap-10 shrink-0">
              <span className="font-display text-base md:text-lg font-semibold tracking-tight text-white/85 hover:text-white transition-colors whitespace-nowrap">
                {client}
              </span>
              <span className="text-[#3B82F6]/60 select-none" aria-hidden="true">
                /
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
