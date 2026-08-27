import React, { useState } from 'react';
import {
  Layers,
  Code2,
  FileJson,
  CheckCircle,
  AlertCircle,
  Copy,
  Check,
  Zap,
  Cpu,
  FileCheck2,
  Search,
  Filter
} from 'lucide-react';
import { AI_MODULES } from '../data/modulesData';
import { AIModule } from '../types';

export const ModuleMatrixView: React.FC = () => {
  const [selectedModuleId, setSelectedModuleId] = useState<string>(AI_MODULES[0].id);
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'gosu' | 'schema' | 'payload' | 'derisk'>('overview');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  const filteredModules = AI_MODULES.filter((m) => {
    const matchesCat = categoryFilter === 'ALL' || m.category === categoryFilter;
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const currentModule: AIModule =
    AI_MODULES.find((m) => m.id === selectedModuleId) || AI_MODULES[0];

  const handleCopyCode = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Header & Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-xs">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-600" />
            The 8 AI Document Automation Modules
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Detailed contracts, Gosu plugin stubs, confidence thresholds, and offline isolation indices.
          </p>
        </div>

        {/* Filter Pills & Search */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search module..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg text-xs">
            {['ALL', 'Ingestion & Processing', 'Generation & Issuance', 'Quality & Intelligence'].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-2.5 py-1 rounded-md transition text-xs ${
                  categoryFilter === cat
                    ? 'bg-white text-slate-900 font-bold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat === 'ALL' ? 'All (8)' : cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Grid: Sidebar Module List + Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Module Selector Sidebar */}
        <div className="lg:col-span-4 space-y-2.5">
          {filteredModules.map((module) => {
            const isSelected = module.id === currentModule.id;
            return (
              <button
                key={module.id}
                onClick={() => setSelectedModuleId(module.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition flex flex-col gap-2 ${
                  isSelected
                    ? 'bg-slate-50 border-indigo-600 shadow-xs ring-1 ring-indigo-600'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold ${isSelected ? 'text-indigo-900' : 'text-slate-900'}`}>
                    {module.name}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    module.isolationScore >= 90
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-indigo-100 text-indigo-800'
                  }`}>
                    {module.isolationScore}% Offline
                  </span>
                </div>

                <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                  {module.shortDesc}
                </p>

                <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-100">
                  <span className="font-mono">{module.guidewireIntegrationPoint.type}</span>
                  <span className="font-medium text-slate-500">{module.category}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Module Inspector Detail Card */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden flex flex-col">
          {/* Header */}
          <div className="p-5 border-b border-slate-200 bg-slate-50/70">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">
                  {currentModule.category}
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  {currentModule.name}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <div className="px-2.5 py-1 rounded bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                  {currentModule.isolationScore}% Offline De-Riskable
                </div>
              </div>
            </div>

            {/* Sub Tabs */}
            <div className="flex overflow-x-auto space-x-1.5 mt-4 pt-2 border-t border-slate-200 text-xs">
              <button
                onClick={() => setActiveSubTab('overview')}
                className={`px-3 py-1.5 rounded-lg font-medium transition ${
                  activeSubTab === 'overview'
                    ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                    : 'text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                Overview & Architecture
              </button>

              <button
                onClick={() => setActiveSubTab('gosu')}
                className={`px-3 py-1.5 rounded-lg font-medium transition flex items-center gap-1.5 ${
                  activeSubTab === 'gosu'
                    ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                    : 'text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                Gosu Plugin Stub
              </button>

              <button
                onClick={() => setActiveSubTab('schema')}
                className={`px-3 py-1.5 rounded-lg font-medium transition flex items-center gap-1.5 ${
                  activeSubTab === 'schema'
                    ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                    : 'text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                <FileJson className="w-3.5 h-3.5" />
                OpenAPI Schema
              </button>

              <button
                onClick={() => setActiveSubTab('payload')}
                className={`px-3 py-1.5 rounded-lg font-medium transition flex items-center gap-1.5 ${
                  activeSubTab === 'payload'
                    ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                    : 'text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                Sample Payloads
              </button>

              <button
                onClick={() => setActiveSubTab('derisk')}
                className={`px-3 py-1.5 rounded-lg font-medium transition flex items-center gap-1.5 ${
                  activeSubTab === 'derisk'
                    ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                    : 'text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                <CheckCircle className="w-3.5 h-3.5" />
                De-Risking Plan
              </button>
            </div>
          </div>

          {/* Tab Content Body */}
          <div className="p-5 flex-1 overflow-y-auto space-y-5">
            {/* SUB-TAB 1: Overview */}
            {activeSubTab === 'overview' && (
              <div className="space-y-5">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                    Functional Purpose
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {currentModule.description}
                  </p>
                </div>

                {/* Probabilistic vs Deterministic split */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-amber-50/60 border border-amber-200/80 rounded-xl p-4 space-y-2">
                    <span className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                      <Cpu className="w-4 h-4 text-amber-600" />
                      Probabilistic AI Dimension
                    </span>
                    <p className="text-xs text-amber-900/90 leading-relaxed">
                      {currentModule.probabilisticAspect}
                    </p>
                  </div>

                  <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-xl p-4 space-y-2">
                    <span className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                      <FileCheck2 className="w-4 h-4 text-emerald-600" />
                      Deterministic Gosu Dimension
                    </span>
                    <p className="text-xs text-emerald-900/90 leading-relaxed">
                      {currentModule.deterministicAspect}
                    </p>
                  </div>
                </div>

                {/* Guidewire Integration Point */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                  <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-indigo-600" />
                    Guidewire PolicyCenter Integration Point
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-slate-400 block font-medium">Integration Type:</span>
                      <span className="font-mono text-slate-800 font-semibold">
                        {currentModule.guidewireIntegrationPoint.type}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-medium">Target Class / Hook:</span>
                      <span className="font-mono text-indigo-600 font-semibold">
                        {currentModule.guidewireIntegrationPoint.targetClass}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 pt-1">
                    {currentModule.guidewireIntegrationPoint.description}
                  </p>
                </div>

                {/* Confidence Thresholds */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Recommended Confidence Routing Thresholds
                  </h4>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200">
                      <span className="text-[10px] text-emerald-800 font-bold block">Auto-Accept / Commit</span>
                      <span className="text-base font-bold text-emerald-700">&gt; {(currentModule.confidenceThresholds.autoAccept * 100).toFixed(0)}%</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200">
                      <span className="text-[10px] text-amber-800 font-bold block">Underwriter Review PCF</span>
                      <span className="text-base font-bold text-amber-700">{(currentModule.confidenceThresholds.underwriterReview * 100).toFixed(0)}% - {(currentModule.confidenceThresholds.autoAccept * 100).toFixed(0)}%</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200">
                      <span className="text-[10px] text-rose-800 font-bold block">Hard Reject / Fallback</span>
                      <span className="text-base font-bold text-rose-700">&lt; {(currentModule.confidenceThresholds.hardReject * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SUB-TAB 2: Gosu Stub */}
            {activeSubTab === 'gosu' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-mono">
                    Mock Plugin Implementation (Runs 100% offline in local Gosu/Java)
                  </span>
                  <button
                    onClick={() => handleCopyCode(currentModule.gosuStubSnippet)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-mono transition"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCode ? 'Copied!' : 'Copy Gosu Code'}</span>
                  </button>
                </div>

                <pre className="p-4 rounded-xl bg-slate-900 text-slate-200 text-xs font-mono overflow-x-auto border border-slate-800 leading-relaxed">
                  {currentModule.gosuStubSnippet}
                </pre>
              </div>
            )}

            {/* SUB-TAB 3: Schema */}
            {activeSubTab === 'schema' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-mono">
                    JSON Schema (Use for Mock Servers, TypeScript, & Gosu DTO generation)
                  </span>
                  <button
                    onClick={() => handleCopyCode(currentModule.contractSchema)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-mono transition"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCode ? 'Copied!' : 'Copy Schema'}</span>
                  </button>
                </div>

                <pre className="p-4 rounded-xl bg-slate-900 text-emerald-400 text-xs font-mono overflow-x-auto border border-slate-800 leading-relaxed">
                  {currentModule.contractSchema}
                </pre>
              </div>
            )}

            {/* SUB-TAB 4: Sample Payloads */}
            {activeSubTab === 'payload' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                    Sample Inbound Request Payload
                  </span>
                  <pre className="p-3 rounded-lg bg-slate-900 text-cyan-300 text-xs font-mono overflow-x-auto border border-slate-800 max-h-80 overflow-y-auto">
                    {JSON.stringify(currentModule.samplePayload.request, null, 2)}
                  </pre>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                    Sample AI Output Response Payload
                  </span>
                  <pre className="p-3 rounded-lg bg-slate-900 text-emerald-300 text-xs font-mono overflow-x-auto border border-slate-800 max-h-80 overflow-y-auto">
                    {JSON.stringify(currentModule.samplePayload.response, null, 2)}
                  </pre>
                </div>
              </div>
            )}

            {/* SUB-TAB 5: De-risking Checklist */}
            {activeSubTab === 'derisk' && (
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                    Week 1 - 4 Zero-Access Action Items for {currentModule.name}
                  </h4>
                  <div className="space-y-2">
                    {currentModule.deRiskingStrategy.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900"
                      >
                        <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs space-y-1">
                    <span className="font-bold text-slate-900 block">Mockable Offline (Zero-Access):</span>
                    <ul className="list-disc list-inside text-slate-600 space-y-0.5">
                      {currentModule.mockableOffline.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs space-y-1">
                    <span className="font-bold text-amber-900 block">Requires Live Guidewire For:</span>
                    <ul className="list-disc list-inside text-amber-800 space-y-0.5">
                      {currentModule.requiresLiveGuidewireFor.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
