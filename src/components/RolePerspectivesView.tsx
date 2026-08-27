import React, { useState } from 'react';
import {
  Terminal,
  Network,
  Code,
  CheckCircle2,
  Cpu,
  AlertTriangle,
  Lock,
  ShieldCheck
} from 'lucide-react';
import { ROLE_ROADMAPS } from '../data/rolesData';
import { RoleRoadmap, RoleType } from '../types';

export const RolePerspectivesView: React.FC = () => {
  const [selectedRoleId, setSelectedRoleId] = useState<RoleType>('architect');

  const currentRole: RoleRoadmap =
    ROLE_ROADMAPS.find((r) => r.id === selectedRoleId) || ROLE_ROADMAPS[0];

  const getRoleIcon = (roleId: RoleType) => {
    switch (roleId) {
      case 'architect':
        return <Network className="w-4 h-4" />;
      case 'developer':
        return <Code className="w-4 h-4" />;
      case 'qa':
        return <CheckCircle2 className="w-4 h-4" />;
      case 'lead':
        return <Cpu className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Role Navigation Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
            <Terminal className="w-5 h-5 text-indigo-600" />
            Multi-Discipline Role Perspectives
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            How each discipline works in parallel without being blocked by limited Guidewire or AI API access.
          </p>
        </div>

        {/* Role Switcher Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-100">
          {ROLE_ROADMAPS.map((r) => {
            const isSelected = r.id === selectedRoleId;
            return (
              <button
                key={r.id}
                onClick={() => setSelectedRoleId(r.id)}
                className={`p-3 rounded-xl border text-left transition flex items-center gap-2.5 ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'}`}>
                  {getRoleIcon(r.id)}
                </div>
                <div>
                  <span className="text-xs font-bold block">{r.title.split(' ')[0]}</span>
                  <span className={`text-[10px] block ${isSelected ? 'text-indigo-100' : 'text-slate-400'}`}>
                    {r.id === 'developer' ? 'Gosu & PCF' : r.id === 'lead' ? 'AI Eng' : r.id === 'qa' ? 'QA & Tests' : 'Architecture'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Role Detailed Board */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs space-y-6">
        {/* Role Header Info */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">
              Discipline Blueprint
            </span>
            <h3 className="text-lg font-bold text-slate-900">
              {currentRole.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">
              {currentRole.roleDescription}
            </p>
          </div>
        </div>

        {/* Deliverables Matrix: Offline vs Live Required */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Offline Deliverables (Zero-Access) */}
          <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-900 uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              100% Offline Deliverables (Weeks 1-8)
            </div>
            <ul className="space-y-2 text-xs text-slate-700">
              {currentRole.offlineDeliverables.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Live Access Required */}
          <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-900 uppercase tracking-wider">
              <Lock className="w-4 h-4 text-amber-600" />
              Gated Live Access Requirements (Weeks 9+)
            </div>
            <ul className="space-y-2 text-xs text-slate-700">
              {currentRole.liveAccessRequirements.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Risks & Mitigations for this role */}
        <div className="space-y-3 pt-2">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Key Environmental Risks & Engineered Mitigations
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {currentRole.keyRisksAndMitigations.map((km, idx) => (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs"
              >
                <div className="flex items-center gap-1.5 font-bold text-rose-700">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Risk Identified</span>
                </div>
                <p className="text-slate-600 italic">
                  "{km.risk}"
                </p>
                <div className="pt-2 border-t border-slate-200 text-slate-900 font-medium">
                  <span className="text-indigo-600 font-bold block mb-0.5">Mitigation:</span>
                  {km.mitigation}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Step-by-Step Execution Guide */}
        <div className="space-y-3 pt-2">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Phased Execution Timeline for {currentRole.title}
          </h4>
          <div className="space-y-2.5">
            {currentRole.stepByStepGuide.map((step, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-lg bg-slate-50 border border-slate-200 gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-indigo-600">
                      {step.phase}
                    </span>
                    <span className="font-semibold text-slate-900">
                      {step.action}
                    </span>
                  </div>
                  <div className="text-slate-600">
                    <strong>Output:</strong> {step.output}
                  </div>
                </div>

                <div className="sm:text-right shrink-0">
                  <span className="text-[10px] text-slate-400 block font-mono">Dependency:</span>
                  <span className="px-2 py-0.5 rounded bg-slate-200 text-[11px] font-medium text-slate-800">
                    {step.dependency}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
