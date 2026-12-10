import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  SlidersHorizontal,
  Play,
  RotateCcw,
  Layers,
  Smartphone,
  Monitor,
  ArrowRight,
} from 'lucide-react';
import { ProjectCaseStudy } from '../data/portfolioData';

interface ProjectPreviewProps {
  type: ProjectCaseStudy['previewType'];
  interactive?: boolean;
}

export const ProjectPreview: React.FC<ProjectPreviewProps> = ({ type, interactive = false }) => {
  switch (type) {
    case 'fsc':
      return <FscPreview interactive={interactive} />;
    case 'yokogawa':
      return <YokogawaPreview interactive={interactive} />;
    case 'expedia':
      return <ExpediaPreview interactive={interactive} />;
    case 'slds':
      return <SldsPreview interactive={interactive} />;
    case 'samsung-hp':
      return <SamsungHpPreview interactive={interactive} />;
    case 'n8n-genai':
      return <N8nGenaiPreview interactive={interactive} />;
  }
};

const FscPreview: React.FC<{ interactive: boolean }> = ({ interactive }) => {
  const [regionFilter, setRegionFilter] = useState<'All' | 'Flagged' | 'Verified'>('All');

  const rows = [
    { id: 'FSC-C10482', region: 'Nordic Timber Co.', score: '98.4%', state: 'Verified' },
    { id: 'FSC-C20911', region: 'Amazonia Mills', score: '71.2%', state: 'Flagged' },
    { id: 'FSC-C08439', region: 'Boreal Paper Ltd.', score: '96.1%', state: 'Verified' },
    { id: 'FSC-C19304', region: 'Pacific Pulp Group', score: '74.8%', state: 'Flagged' },
  ].filter((r) => regionFilter === 'All' || r.state === regionFilter);

  return (
    <div className="w-full h-full bg-[#F8FAFC] border border-zinc-200/80 rounded-xl p-4 flex flex-col justify-between gap-3 text-left select-none">
      <div className="flex items-center justify-between gap-2 border-b border-zinc-200 pb-2.5">
        <div>
          <p className="text-[11px] font-mono text-zinc-500">Chain-of-Custody Explorer</p>
          <p className="text-xs font-semibold text-zinc-900">AI Anomaly &amp; Compliance Queue</p>
        </div>
        {interactive ? (
          <div className="flex items-center gap-1 bg-zinc-200/70 p-0.5 rounded-lg">
            {(['All', 'Verified', 'Flagged'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setRegionFilter(tab)}
                className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  regionFilter === tab
                    ? 'bg-white text-zinc-900 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        ) : (
          <span className="text-[11px] font-mono text-[#2563EB] tabular-nums">Next.js UI</span>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="bg-white border border-zinc-200 rounded-lg p-2.5">
          <p className="text-[10px] text-zinc-500">Active Audits</p>
          <p className="text-sm font-semibold font-mono text-zinc-900 tabular-nums mt-0.5">1,284</p>
        </div>
        <div className="bg-white border border-zinc-200 rounded-lg p-2.5">
          <p className="text-[10px] text-zinc-500">AI Flagged</p>
          <p className="text-sm font-semibold font-mono text-amber-700 tabular-nums mt-0.5">18</p>
        </div>
        <div className="bg-white border border-zinc-200 rounded-lg p-2.5">
          <p className="text-[10px] text-zinc-500">Verified</p>
          <p className="text-sm font-semibold font-mono text-emerald-700 tabular-nums mt-0.5">98.6%</p>
        </div>
      </div>

      <div className="bg-white border border-zinc-200 rounded-lg divide-y divide-zinc-100 overflow-hidden">
        {rows.map((row) => (
          <div
            key={row.id}
            className="px-3 py-2 flex items-center justify-between gap-2 text-[11px]"
          >
            <div className="min-w-0">
              <span className="font-mono text-zinc-500 mr-2">{row.id}</span>
              <span className="font-medium text-zinc-900 truncate">{row.region}</span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="font-mono tabular-nums text-zinc-700">{row.score}</span>
              <span
                className={`inline-flex items-center gap-1 font-medium ${
                  row.state === 'Verified' ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                {row.state === 'Verified' ? (
                  <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="w-3 h-3" aria-hidden="true" />
                )}
                {row.state}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const YokogawaPreview: React.FC<{ interactive: boolean }> = ({ interactive }) => {
  const [unit, setUnit] = useState<'Turbine A' | 'Compressor B'>('Turbine A');

  const metrics =
    unit === 'Turbine A'
      ? [
          { label: 'Thermal Load', val: '412.6 °C', status: 'Nominal' },
          { label: 'Line Pressure', val: '18.4 bar', status: 'Nominal' },
          { label: 'Vibration Peak', val: '4.8 mm/s', status: 'Inspect' },
        ]
      : [
          { label: 'Thermal Load', val: '389.1 °C', status: 'Nominal' },
          { label: 'Line Pressure', val: '21.0 bar', status: 'Nominal' },
          { label: 'Vibration Peak', val: '2.1 mm/s', status: 'Nominal' },
        ];

  return (
    <div className="w-full h-full bg-[#111318] text-zinc-100 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between gap-3 text-left select-none">
      <div className="flex items-center justify-between gap-2 border-b border-zinc-800 pb-2.5">
        <div>
          <p className="text-[11px] font-mono text-zinc-400">Plant Telemetry Console</p>
          <p className="text-xs font-semibold text-white">Operator Alarm Hierarchy</p>
        </div>
        {interactive ? (
          <div className="flex items-center gap-1 bg-zinc-900 p-0.5 rounded-lg border border-zinc-800">
            {(['Turbine A', 'Compressor B'] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnit(u)}
                className={`px-2 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  unit === u ? 'bg-[#2563EB] text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        ) : (
          <span className="text-[11px] font-mono text-zinc-400">Power BI + React</span>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {metrics.map((m) => (
          <div key={m.label} className="bg-zinc-900/90 border border-zinc-800 rounded-lg p-2.5">
            <p className="text-[10px] text-zinc-400">{m.label}</p>
            <p className="text-xs font-mono font-medium text-white tabular-nums mt-0.5">{m.val}</p>
            <p
              className={`text-[10px] mt-1 font-medium ${
                m.status === 'Nominal' ? 'text-emerald-400' : 'text-amber-400'
              }`}
            >
              {m.status}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-zinc-900/60 border border-zinc-800 rounded-lg p-3">
        <div className="flex items-center justify-between text-[10px] text-zinc-400 mb-2">
          <span>24h Output Stability ({unit})</span>
          <span className="font-mono tabular-nums text-zinc-200">99.2% Uptime</span>
        </div>
        <svg viewBox="0 0 260 44" className="w-full h-10 overflow-visible" aria-hidden="true">
          <path
            d={
              unit === 'Turbine A'
                ? 'M0 32 L28 28 L56 30 L84 18 L112 22 L140 12 L168 15 L196 9 L224 14 L260 8'
                : 'M0 24 L28 22 L56 19 L84 21 L112 16 L140 18 L168 14 L196 15 L224 11 L260 12'
            }
            fill="none"
            stroke="#3B82F6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};

const ExpediaPreview: React.FC<{ interactive: boolean }> = ({ interactive }) => {
  const [quarter, setQuarter] = useState<'Q3' | 'Q4'>('Q4');

  const bars =
    quarter === 'Q4'
      ? [
          { market: 'EMEA', pct: 84, rev: '$4.8M' },
          { market: 'APAC', pct: 72, rev: '$3.6M' },
          { market: 'AMER', pct: 91, rev: '$6.2M' },
        ]
      : [
          { market: 'EMEA', pct: 76, rev: '$4.1M' },
          { market: 'APAC', pct: 64, rev: '$3.0M' },
          { market: 'AMER', pct: 82, rev: '$5.4M' },
        ];

  return (
    <div className="w-full h-full bg-white border border-zinc-200 rounded-xl p-4 flex flex-col justify-between gap-3 text-left select-none">
      <div className="flex items-center justify-between gap-2 border-b border-zinc-200 pb-2.5">
        <div>
          <p className="text-[11px] font-mono text-zinc-500">Partner Revenue Matrix</p>
          <p className="text-xs font-semibold text-zinc-900">Regional Conversion Yield</p>
        </div>
        {interactive ? (
          <div className="flex items-center gap-1 bg-zinc-100 p-0.5 rounded-lg">
            {(['Q3', 'Q4'] as const).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setQuarter(q)}
                className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  quarter === q ? 'bg-white text-zinc-900 shadow-xs' : 'text-zinc-600'
                }`}
              >
                {q} 2025
              </button>
            ))}
          </div>
        ) : (
          <span className="text-[11px] font-mono text-zinc-500">Agile UX</span>
        )}
      </div>

      <div className="space-y-2.5">
        {bars.map((bar) => (
          <div key={bar.market} className="space-y-1">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-medium text-zinc-800">{bar.market} Partner Tier</span>
              <span className="font-mono tabular-nums text-zinc-600">
                {bar.rev} · {bar.pct}%
              </span>
            </div>
            <div className="w-full h-2 bg-zinc-100 rounded-sm overflow-hidden">
              <div
                className="h-full bg-[#2563EB] transition-all duration-200"
                style={{ width: `${bar.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-2 border-t border-zinc-100">
        <span>Usability Score Benchmark</span>
        <span className="font-mono tabular-nums font-medium text-zinc-900">
          +28% Task Speed
        </span>
      </div>
    </div>
  );
};

const SldsPreview: React.FC<{ interactive: boolean }> = ({ interactive }) => {
  const [activeToken, setActiveToken] = useState<'Spacing' | 'States'>('Spacing');

  return (
    <div className="w-full h-full bg-[#F4F5F7] border border-zinc-200 rounded-xl p-4 flex flex-col justify-between gap-3 text-left select-none">
      <div className="flex items-center justify-between gap-2 border-b border-zinc-200 pb-2.5">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
          <span className="text-xs font-semibold text-zinc-900">SLDS Governance Kit</span>
        </div>
        {interactive ? (
          <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-zinc-200">
            {(['Spacing', 'States'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActiveToken(t)}
                className={`px-2 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeToken === t ? 'bg-zinc-900 text-white' : 'text-zinc-600'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        ) : (
          <span className="text-[11px] font-mono text-zinc-500">40+ Modules</span>
        )}
      </div>

      {activeToken === 'Spacing' ? (
        <div className="bg-white border border-zinc-200 rounded-lg p-3 space-y-2.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-medium text-zinc-900">Lightning Field Card</span>
            <span className="font-mono text-zinc-500">4px / 8px Grid</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="border border-zinc-200 rounded p-2">
              <p className="text-[10px] text-zinc-500">Service SLA</p>
              <p className="text-xs font-semibold text-zinc-900 mt-0.5">Priority Tier 1</p>
            </div>
            <div className="border border-zinc-200 rounded p-2">
              <p className="text-[10px] text-zinc-500">Technician</p>
              <p className="text-xs font-semibold text-zinc-900 mt-0.5">Assigned · On-Site</p>
            </div>
          </div>
          <div className="flex items-center gap-2 pt-1">
            <span className="px-2.5 py-1 text-[11px] font-medium bg-[#2563EB] text-white rounded">
              Primary Action
            </span>
            <span className="px-2.5 py-1 text-[11px] font-medium border border-zinc-300 text-zinc-700 rounded">
              Secondary
            </span>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-zinc-200 rounded-lg p-3 space-y-2 text-[11px]">
          <div className="flex items-center justify-between">
            <span className="text-zinc-600">Focus Ring (WCAG AA)</span>
            <span className="font-mono text-[#2563EB]">2px solid #2563EB</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-zinc-600">Validation Error</span>
            <span className="font-mono text-rose-700">Icon + Explicit Message</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-zinc-600">Touch Target Min</span>
            <span className="font-mono text-zinc-900">44 × 44 px</span>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between text-[11px] text-zinc-500">
        <span>Salesforce Lightning Experience</span>
        <span className="font-mono tabular-nums text-zinc-800">50% Fewer QA Bugs</span>
      </div>
    </div>
  );
};

const SamsungHpPreview: React.FC<{ interactive: boolean }> = ({ interactive }) => {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <div className="w-full h-full bg-white border border-zinc-200 rounded-xl p-4 flex flex-col justify-between gap-3 text-left select-none">
      <div className="flex items-center justify-between gap-2 border-b border-zinc-200 pb-2.5">
        <div>
          <p className="text-[11px] font-mono text-zinc-500">Omnichannel Support Flow</p>
          <p className="text-xs font-semibold text-zinc-900">Device Diagnostics &amp; Warranty</p>
        </div>
        {interactive ? (
          <div className="flex items-center gap-1 bg-zinc-100 p-0.5 rounded-lg">
            <button
              type="button"
              onClick={() => setViewport('desktop')}
              className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                viewport === 'desktop' ? 'bg-white text-zinc-900 shadow-xs' : 'text-zinc-600'
              }`}
            >
              <Monitor className="w-3 h-3" aria-hidden="true" />
              Desktop
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                viewport === 'mobile' ? 'bg-white text-zinc-900 shadow-xs' : 'text-zinc-600'
              }`}
            >
              <Smartphone className="w-3 h-3" aria-hidden="true" />
              Mobile
            </button>
          </div>
        ) : (
          <span className="text-[11px] font-mono text-zinc-500">Responsive UI</span>
        )}
      </div>

      <div
        className={`mx-auto w-full transition-all duration-200 border border-zinc-200 rounded-lg bg-[#FAFAFA] p-3 ${
          viewport === 'mobile' ? 'max-w-[220px]' : 'w-full'
        }`}
      >
        <p className="text-[10px] font-mono text-zinc-500">Step 02 · Serial Verification</p>
        <p className="text-xs font-semibold text-zinc-900 mt-0.5">Enterprise Fleet Coverage</p>
        <div
          className={`mt-2.5 grid gap-2 ${
            viewport === 'mobile' ? 'grid-cols-1' : 'grid-cols-2'
          }`}
        >
          <div className="bg-white border border-zinc-200 rounded p-2">
            <p className="text-[10px] text-zinc-500">Firmware Health</p>
            <p className="text-[11px] font-medium text-emerald-700 mt-0.5">Verified Current</p>
          </div>
          <div className="bg-white border border-zinc-200 rounded p-2">
            <p className="text-[10px] text-zinc-500">Next-Day Care</p>
            <p className="text-[11px] font-medium text-zinc-900 mt-0.5">Eligible · Active</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-zinc-500">
        <span>A/B Tested Guided Triage</span>
        <span className="font-mono tabular-nums text-zinc-900">44px+ Touch Spec</span>
      </div>
    </div>
  );
};

const N8nGenaiPreview: React.FC<{ interactive: boolean }> = ({ interactive }) => {
  const [step, setStep] = useState<number>(3);

  const nodes = [
    { id: 0, title: 'Figma Token Hook', meta: 'Webhook Trigger' },
    { id: 1, title: 'GPT-4o a11y Audit', meta: 'AI-Agent Node' },
    { id: 2, title: 'React + Tailwind', meta: 'Copilot Scaffold' },
    { id: 3, title: 'GitHub PR Ready', meta: 'Azure DevOps Sync' },
  ];

  const runSimulation = () => {
    setStep(0);
    setTimeout(() => setStep(1), 220);
    setTimeout(() => setStep(2), 440);
    setTimeout(() => setStep(3), 660);
  };

  return (
    <div className="w-full h-full bg-[#FAFAFA] border border-zinc-200 rounded-xl p-4 flex flex-col justify-between gap-3 text-left select-none">
      <div className="flex items-center justify-between gap-2 border-b border-zinc-200 pb-2.5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
          <span className="text-xs font-semibold text-zinc-900">n8n Design-Ops Pipeline</span>
        </div>
        {interactive ? (
          <button
            type="button"
            onClick={runSimulation}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium bg-zinc-900 text-white rounded-md hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
          >
            {step === 3 ? (
              <>
                <Play className="w-3 h-3" aria-hidden="true" />
                Run Flow
              </>
            ) : (
              <>
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                Running
              </>
            )}
          </button>
        ) : (
          <span className="text-[11px] font-mono text-zinc-500">3x Delivery</span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2">
        {nodes.map((n, idx) => {
          const active = idx <= step;
          return (
            <div
              key={n.id}
              className={`rounded-lg border p-2.5 transition-colors ${
                active ? 'bg-white border-[#2563EB]/40' : 'bg-zinc-100 border-zinc-200 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                <span>0{idx + 1}</span>
                {idx < 3 && <ArrowRight className="w-2.5 h-2.5 text-zinc-400" aria-hidden="true" />}
              </div>
              <p className="text-[11px] font-semibold text-zinc-900 mt-1">{n.title}</p>
              <p className="text-[10px] text-zinc-500">{n.meta}</p>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-[11px] text-zinc-500">
        <span>Automated Design Handoff</span>
        <span className="font-mono tabular-nums text-zinc-900">Webhooks + AI Nodes</span>
      </div>
    </div>
  );
};
