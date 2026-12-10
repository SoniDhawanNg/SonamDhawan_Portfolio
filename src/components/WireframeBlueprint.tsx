import React, { useState } from 'react';
import { Monitor, Smartphone } from 'lucide-react';
import { ProjectCaseStudy } from '../data/portfolioData';

interface WireframeBlueprintProps {
  project: ProjectCaseStudy;
}

export const WireframeBlueprint: React.FC<WireframeBlueprintProps> = ({ project }) => {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  const { wireframe } = project;

  return (
    <div className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden">
      {/* Toolbar Header */}
      <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs font-semibold text-slate-800">
            Low-Fidelity Wireframe Blueprint · {project.client}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">{wireframe.layoutFocus}</p>
        </div>

        <div className="flex items-center gap-1 bg-slate-200/70 p-1 rounded-lg">
          <button
            type="button"
            onClick={() => setViewport('desktop')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              viewport === 'desktop'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
            Desktop Wireframe
          </button>
          <button
            type="button"
            onClick={() => setViewport('mobile')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              viewport === 'mobile'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
            Mobile Wireframe
          </button>
        </div>
      </div>

      {/* Blueprint Canvas */}
      <div className="p-6 sm:p-8 bg-[#F8FAFC] bg-grid-light">
        {viewport === 'desktop' ? (
          <div className="max-w-3xl mx-auto rounded-xl border-2 border-dashed border-slate-300 bg-white p-5 space-y-4 shadow-xs">
            {/* Wireframe Top Bar */}
            <div className="border border-slate-300 rounded-lg px-4 py-2.5 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="w-20 h-3 bg-slate-300 rounded-xs" />
                <span className="text-[11px] font-mono text-slate-600">{wireframe.topZone}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-14 h-5 border border-slate-300 rounded-xs bg-white" />
                <div className="w-16 h-5 bg-slate-800 rounded-xs" />
              </div>
            </div>

            {/* Wireframe Main Split */}
            <div className="grid grid-cols-12 gap-4">
              {/* Left Rail */}
              <div className="col-span-3 border border-dashed border-slate-300 rounded-lg p-3 bg-slate-50/70 space-y-2.5">
                <p className="text-[10px] font-mono uppercase tracking-wide text-slate-500">
                  Navigation / Filters
                </p>
                <p className="text-xs font-medium text-slate-800">{wireframe.leftZone}</p>
                <div className="space-y-1.5 pt-1">
                  <div className="h-2.5 w-full bg-slate-200 rounded-xs" />
                  <div className="h-2.5 w-4/5 bg-slate-200 rounded-xs" />
                  <div className="h-2.5 w-3/4 bg-slate-200 rounded-xs" />
                </div>
              </div>

              {/* Center Workspace */}
              <div className="col-span-6 border border-slate-300 rounded-lg p-3.5 bg-white space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-mono uppercase tracking-wide text-slate-500">
                    Primary Canvas
                  </p>
                  <span className="text-[10px] font-mono text-[#2563EB]">12-Col Grid</span>
                </div>
                <p className="text-xs font-semibold text-slate-900">{wireframe.centerZone}</p>
                <div className="grid grid-cols-3 gap-2">
                  <div className="h-10 border border-slate-200 rounded bg-slate-50" />
                  <div className="h-10 border border-slate-200 rounded bg-slate-50" />
                  <div className="h-10 border border-slate-200 rounded bg-slate-50" />
                </div>
                <div className="border border-dashed border-slate-300 rounded p-2.5 space-y-1.5">
                  <div className="h-2.5 w-full bg-slate-200 rounded-xs" />
                  <div className="h-2.5 w-5/6 bg-slate-200 rounded-xs" />
                  <div className="h-2.5 w-2/3 bg-slate-200 rounded-xs" />
                </div>
              </div>

              {/* Right Contextual Inspector */}
              <div className="col-span-3 border border-dashed border-slate-300 rounded-lg p-3 bg-slate-50/70 space-y-2.5">
                <p className="text-[10px] font-mono uppercase tracking-wide text-slate-500">
                  Inspector / Action
                </p>
                <p className="text-xs font-medium text-slate-800">{wireframe.rightZone}</p>
                <div className="h-16 border border-slate-200 rounded bg-white" />
                <div className="h-6 bg-slate-800 rounded-xs" />
              </div>
            </div>

            {/* Wireframe Annotations */}
            <div className="pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {wireframe.annotations.map((note, idx) => (
                <div key={note} className="text-xs text-slate-600 flex items-start gap-2">
                  <span className="font-mono font-semibold text-[#2563EB] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{note}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-[300px] mx-auto rounded-2xl border-2 border-dashed border-slate-400 bg-white p-4 space-y-3 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <div className="w-16 h-3 bg-slate-300 rounded-xs" />
              <div className="w-6 h-6 border border-slate-300 rounded-xs" />
            </div>

            <div className="border border-slate-300 rounded-lg p-2.5 bg-slate-50">
              <p className="text-[10px] font-mono text-slate-500">Sticky Header &amp; Filter</p>
              <p className="text-xs font-semibold text-slate-900 mt-0.5">{wireframe.topZone}</p>
            </div>

            <div className="border border-slate-300 rounded-lg p-3 space-y-2">
              <p className="text-[10px] font-mono text-slate-500">Stacked Primary Feed</p>
              <p className="text-xs font-medium text-slate-800">{wireframe.centerZone}</p>
              <div className="h-12 border border-dashed border-slate-300 rounded bg-slate-50" />
              <div className="h-12 border border-dashed border-slate-300 rounded bg-slate-50" />
            </div>

            <div className="border border-slate-300 rounded-lg p-2.5 bg-slate-50">
              <p className="text-[10px] font-mono text-slate-500">Thumb Action Sheet</p>
              <p className="text-xs font-medium text-slate-800 mt-0.5">{wireframe.rightZone}</p>
              <div className="mt-2 h-8 bg-slate-800 rounded-xs flex items-center justify-center text-[10px] font-mono text-white">
                44px+ Primary CTA
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
