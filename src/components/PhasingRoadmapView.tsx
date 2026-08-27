import React, { useState } from 'react';
import {
  GitBranch,
  Calendar,
  CheckCircle,
  ShieldCheck,
  Zap,
  Unlock
} from 'lucide-react';
import { PHASING_MILESTONES } from '../data/phasingData';
import { PhasingMilestone } from '../types';

export const PhasingRoadmapView: React.FC = () => {
  const [selectedPhaseNum, setSelectedPhaseNum] = useState<number>(0);

  const currentPhase: PhasingMilestone =
    PHASING_MILESTONES.find((p) => p.phaseNumber === selectedPhaseNum) || PHASING_MILESTONES[0];

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Header Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-2">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-indigo-600" />
          Environment Access-Aware Implementation Phasing
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-4xl">
          A phased architecture acknowledging real-world infrastructure lead times. Teams accomplish high-value design, contracts, mock harnesses, and standalone pipelines first—saving expensive sandbox hours for verified integrations.
        </p>
      </div>

      {/* Interactive Phase Timeline Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
        {PHASING_MILESTONES.map((phase) => {
          const isSelected = phase.phaseNumber === selectedPhaseNum;
          return (
            <button
              key={phase.phaseNumber}
              onClick={() => setSelectedPhaseNum(phase.phaseNumber)}
              className={`p-3.5 rounded-xl border text-left transition flex flex-col justify-between gap-3 ${
                isSelected
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold ${isSelected ? 'text-indigo-100' : 'text-indigo-600'}`}>
                    Phase {phase.phaseNumber}
                  </span>
                  <span className={`text-[10px] font-medium ${isSelected ? 'text-indigo-200' : 'text-slate-400'}`}>
                    {phase.durationWeeks}
                  </span>
                </div>
                <h4 className={`text-xs font-bold line-clamp-2 ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                  {phase.phaseName.split(':')[1]?.trim() || phase.phaseName}
                </h4>
              </div>

              <div className={`text-[10px] px-2 py-0.5 rounded font-bold truncate ${
                isSelected
                  ? 'bg-white/20 text-white'
                  : phase.phaseNumber === 0
                  ? 'bg-emerald-100 text-emerald-800'
                  : phase.phaseNumber === 1
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-amber-100 text-amber-800'
              }`}>
                {phase.environmentAccessLevel}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Phase Detail Showcase */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs space-y-6">
        {/* Title Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">
                Phase {currentPhase.phaseNumber} Execution Blueprint
              </span>
              <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-slate-100 text-slate-800 border border-slate-200">
                {currentPhase.environmentAccessLevel}
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mt-1">
              {currentPhase.phaseName}
            </h3>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg font-medium self-start sm:self-auto">
            <Calendar className="w-4 h-4 text-indigo-600" />
            <span>Timeline: {currentPhase.durationWeeks}</span>
          </div>
        </div>

        {/* Phase Objectives & Deliverables Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Objectives */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-indigo-600" />
              Strategic Objectives
            </h4>
            <ul className="space-y-2 text-xs text-slate-700">
              {currentPhase.objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1.5 shrink-0" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tangible Deliverables */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              Tangible Work Deliverables
            </h4>
            <ul className="space-y-2 text-xs text-slate-700">
              {currentPhase.deliverables.map((del, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                  <span className="font-medium text-slate-800">{del}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Exit Criteria & De-risking highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {/* Exit Criteria */}
          <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4 space-y-2">
            <h4 className="text-xs font-bold text-blue-900 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              Phase Gate Exit Criteria
            </h4>
            <ul className="space-y-1.5 text-xs text-blue-950">
              {currentPhase.exitCriteria.map((crit, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>{crit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* De-Risking Impact */}
          <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 space-y-2">
            <h4 className="text-xs font-bold text-emerald-900 uppercase tracking-wider flex items-center gap-1.5">
              <Unlock className="w-4 h-4 text-emerald-600" />
              Constraint De-Risking Impact
            </h4>
            <ul className="space-y-1.5 text-xs text-emerald-950">
              {currentPhase.deRiskingHighlights.map((hl, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
