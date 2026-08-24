import React, { useState } from 'react';
import { Property } from '../../types';
import { Layers, Maximize2, Check, Download } from 'lucide-react';

interface FloorPlanViewerProps {
  floorPlan: Property['floorPlan'];
  propertyName: string;
}

export const FloorPlanViewer: React.FC<FloorPlanViewerProps> = ({ floorPlan, propertyName }) => {
  const [activeLevelIndex, setActiveLevelIndex] = useState(0);
  const currentLevel = floorPlan.levels[activeLevelIndex] || floorPlan.levels[0];

  return (
    <div className="bg-[#FAF9F5] border border-[#E0DDD2] rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-semibold tracking-widest text-[#846847] uppercase">
            Architectural Schematics
          </span>
          <h3 className="font-serif text-2xl text-[#18191B] font-light mt-0.5">
            Floor Plan & Layout Flow
          </h3>
        </div>

        {/* Level Tabs */}
        <div className="flex items-center gap-2 bg-[#F4F2EB] p-1 rounded-xl border border-[#E0DDD2] overflow-x-auto">
          {floorPlan.levels.map((lvl, idx) => (
            <button
              key={lvl.name}
              onClick={() => setActiveLevelIndex(idx)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all whitespace-nowrap ${
                activeLevelIndex === idx
                  ? 'bg-[#18191B] text-[#FAF9F5] shadow-sm'
                  : 'text-[#5B5D68] hover:text-[#18191B]'
              }`}
            >
              Level {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Blueprint Visual & Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Schematic Mock Illustration */}
        <div className="lg:col-span-7 bg-[#1C1E22] rounded-xl p-6 relative border border-[#2F3136] overflow-hidden group min-h-[300px] flex flex-col items-center justify-center text-center">
          {/* Blueprint background grid lines */}
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage: 'linear-gradient(#B79D7D 1px, transparent 1px), linear-gradient(90deg, #B79D7D 1px, transparent 1px)',
              backgroundSize: '24px 24px'
            }}
          />

          {/* Architectural Drawing Representation */}
          <div className="relative z-10 w-full max-w-md p-6 border border-[#B79D7D]/40 rounded-lg bg-[#141517]/80 backdrop-blur-sm space-y-4">
            <div className="flex items-center justify-between border-b border-[#B79D7D]/30 pb-3">
              <span className="text-[10px] font-mono tracking-widest text-[#B79D7D] uppercase">
                AVENZA ARCH-SPEC // {propertyName.toUpperCase()}
              </span>
              <span className="text-[10px] font-mono text-[#FAF9F5]/70">
                SCALE 1:50
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 py-4">
              <div className="p-3 border border-dashed border-[#B79D7D]/40 rounded bg-white/5 text-left">
                <div className="text-[10px] text-[#B79D7D] uppercase font-mono">PRIMARY ZONE</div>
                <div className="text-xs text-white font-medium mt-1">Living & Dining Hall</div>
                <div className="text-[9px] text-[#A8ABB7] mt-0.5">28&apos; x 18&apos; / Travertine</div>
              </div>

              <div className="p-3 border border-dashed border-[#B79D7D]/40 rounded bg-white/5 text-left">
                <div className="text-[10px] text-[#B79D7D] uppercase font-mono">CULINARY ATELIER</div>
                <div className="text-xs text-white font-medium mt-1">Show & Wet Kitchens</div>
                <div className="text-[9px] text-[#A8ABB7] mt-0.5">16&apos; x 14&apos; / Quartzite</div>
              </div>

              <div className="p-3 border border-dashed border-[#B79D7D]/40 rounded bg-white/5 text-left">
                <div className="text-[10px] text-[#B79D7D] uppercase font-mono">SANCTUARY SUITE</div>
                <div className="text-xs text-white font-medium mt-1">Master Ensuite & Bath</div>
                <div className="text-[9px] text-[#A8ABB7] mt-0.5">22&apos; x 16&apos; / Oak Deck</div>
              </div>

              <div className="p-3 border border-dashed border-[#B79D7D]/40 rounded bg-white/5 text-left">
                <div className="text-[10px] text-[#B79D7D] uppercase font-mono">OUTDOOR PAVILION</div>
                <div className="text-xs text-white font-medium mt-1">Verandah & Pool Terrace</div>
                <div className="text-[9px] text-[#A8ABB7] mt-0.5">34&apos; x 12&apos; / Basalt</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] text-[#A8ABB7] pt-2 border-t border-[#B79D7D]/30">
              <span>Oriented North-East</span>
              <span className="text-[#B79D7D]">CAD Ref: AVZ-2026-LVL{activeLevelIndex + 1}</span>
            </div>
          </div>
        </div>

        {/* Level Details */}
        <div className="lg:col-span-5 space-y-4">
          <div>
            <span className="text-xs font-semibold text-[#846847] uppercase tracking-wider">
              {currentLevel.name}
            </span>
            <h4 className="font-serif text-2xl text-[#18191B] font-light mt-1">
              Floor Plate: {currentLevel.dimensions}
            </h4>
          </div>

          <div className="space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#4B4D54] block">
              Architectural Program
            </span>
            <ul className="space-y-2">
              {currentLevel.features.map((feat) => (
                <li key={feat} className="flex items-center gap-2.5 text-xs text-[#2A2C30]">
                  <div className="w-4 h-4 rounded-full bg-[#EBF1ED] text-[#2C4334] flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-3">
            <button
              onClick={() => alert(`CAD Architectural Brochure for ${propertyName} - Level ${activeLevelIndex + 1} is being generated.`)}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#18191B] hover:text-[#846847] transition-colors py-2"
            >
              <Download className="w-3.5 h-3.5 text-[#846847]" />
              <span>Download Architectural CAD Package</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
