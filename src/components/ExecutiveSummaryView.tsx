import React, { useState } from 'react';
import {
  ShieldAlert,
  CheckCircle2,
  Lock,
  Zap,
  ArrowRight,
  Split,
  Workflow,
  AlertTriangle,
  Flame,
  FileCheck
} from 'lucide-react';
import { AI_MODULES } from '../data/modulesData';

interface ExecutiveSummaryViewProps {
  onNavigateToTab: (tab: 'modules' | 'roles' | 'roadmap' | 'simulator' | 'stubs' | 'ai-advisor') => void;
}

export const ExecutiveSummaryView: React.FC<ExecutiveSummaryViewProps> = ({ onNavigateToTab }) => {
  const [selectedConstraintView, setSelectedConstraintView] = useState<'principles' | 'bottlenecks' | 'bridge'>('principles');

  // Calculate average isolation readiness
  const avgIsolation = Math.round(
    AI_MODULES.reduce((acc, m) => acc + m.isolationScore, 0) / AI_MODULES.length
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Hero Problem Statement Card with Deep Indigo/Navy Professional Styling */}
      <div className="bg-indigo-900 text-white rounded-xl p-6 sm:p-7 shadow-md relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-indigo-950/80 border border-indigo-700 text-indigo-200 text-[11px] font-bold uppercase tracking-wider">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
              Core Architecture Mandate: Limited Environment Access
            </div>
            <span className="text-xs font-mono text-indigo-300">Target: PolicyCenter 10.x &bull; Gosu 1.14</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            How to Build 8 Guidewire AI Document Modules Without Waiting for Live Environments
          </h2>

          <p className="text-indigo-100 text-xs sm:text-sm leading-relaxed max-w-4xl">
            When access to live Guidewire PolicyCenter, proprietary AI APIs, and enterprise cloud dev environments is delayed, traditional waterfall integration stalls. The solution is a <strong>Constraint-First, Dual-Harness Architecture</strong>: freezing OpenAPI contracts on Day 1, abstracting Gosu logic behind mockable plugin interfaces, and de-risking <strong>{avgIsolation}% of total implementation work 100% offline</strong>.
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-indigo-800">
            <div className="bg-indigo-950/60 rounded-lg p-3 border border-indigo-800/80">
              <span className="text-[11px] text-indigo-300 block font-medium">Offline De-Risking Index</span>
              <span className="text-xl sm:text-2xl font-bold text-emerald-400">{avgIsolation}%</span>
              <span className="text-[10px] text-indigo-200 block">Doable before 1st Guidewire login</span>
            </div>
            <div className="bg-indigo-950/60 rounded-lg p-3 border border-indigo-800/80">
              <span className="text-[11px] text-indigo-300 block font-medium">Core AI Modules</span>
              <span className="text-xl sm:text-2xl font-bold text-cyan-300">8 Modules</span>
              <span className="text-[10px] text-indigo-200 block">Ingestion, Extraction & Audit</span>
            </div>
            <div className="bg-indigo-950/60 rounded-lg p-3 border border-indigo-800/80">
              <span className="text-[11px] text-indigo-300 block font-medium">Parallel Workstreams</span>
              <span className="text-xl sm:text-2xl font-bold text-white">3 Disciplines</span>
              <span className="text-[10px] text-indigo-200 block">Architects, Developers, QA</span>
            </div>
            <div className="bg-indigo-950/60 rounded-lg p-3 border border-indigo-800/80">
              <span className="text-[11px] text-indigo-300 block font-medium">Integration Safety Gate</span>
              <span className="text-xl sm:text-2xl font-bold text-amber-300">&gt;90% Conf.</span>
              <span className="text-[10px] text-indigo-200 block">Probabilistic to Gosu Rules</span>
            </div>
          </div>
        </div>
      </div>

      {/* Strategic Navigation Selector */}
      <div className="bg-white border border-slate-200 rounded-xl p-1.5 shadow-xs flex flex-wrap gap-1">
        <button
          onClick={() => setSelectedConstraintView('principles')}
          className={`flex-1 min-w-[200px] py-2 px-3 text-xs font-semibold rounded-lg transition flex items-center justify-center gap-2 ${
            selectedConstraintView === 'principles'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <Zap className="w-3.5 h-3.5" />
          <span>The 4 Golden Rules (What to Focus on First)</span>
        </button>

        <button
          onClick={() => setSelectedConstraintView('bottlenecks')}
          className={`flex-1 min-w-[200px] py-2 px-3 text-xs font-semibold rounded-lg transition flex items-center justify-center gap-2 ${
            selectedConstraintView === 'bottlenecks'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <Flame className="w-3.5 h-3.5" />
          <span>Bottleneck & Isolation Matrix</span>
        </button>

        <button
          onClick={() => setSelectedConstraintView('bridge')}
          className={`flex-1 min-w-[200px] py-2 px-3 text-xs font-semibold rounded-lg transition flex items-center justify-center gap-2 ${
            selectedConstraintView === 'bridge'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <Split className="w-3.5 h-3.5" />
          <span>Probabilistic AI vs. Gosu Bridge</span>
        </button>
      </div>

      {/* VIEW 1: The 4 Golden Rules */}
      {selectedConstraintView === 'principles' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Principle 1 */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs hover:border-indigo-200 transition-colors space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded bg-emerald-100 flex items-center justify-center text-emerald-800 font-bold text-xs">
                    01
                  </div>
                  <h3 className="font-semibold text-slate-900 text-sm">
                    Contract-First OpenAPI & DTO Freeze
                  </h3>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                  100% Offline
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Before writing a single line of Gosu or Python, define explicit JSON schemas and OpenAPI 3.0 specs for all 8 modules. Generate TypeScript and Gosu DTO classes from these contracts.
              </p>
              <div className="bg-slate-50 rounded-lg p-3 text-xs text-slate-700 space-y-1 border border-slate-200/80">
                <div className="font-semibold text-slate-800 flex items-center gap-1.5 text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Immediate Value:
                </div>
                <p className="text-[11px] text-slate-600">Gosu developers and AI engineers build to the same contract simultaneously without ever needing a shared network or live sandbox.</p>
              </div>
            </div>

            {/* Principle 2 */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs hover:border-indigo-200 transition-colors space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded bg-indigo-100 flex items-center justify-center text-indigo-800 font-bold text-xs">
                    02
                  </div>
                  <h3 className="font-semibold text-slate-900 text-sm">
                    Dual-Harness Gosu Plugin Architecture
                  </h3>
                </div>
                <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 text-[10px] font-bold">
                  Pluggable Mock vs REST
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Define Guidewire Java/Gosu interfaces (e.g. <code>IDocumentClassificationPlugin</code>). Implement two providers: <code>MockDocumentPlugin</code> (reading local JSON fixtures) and <code>RestDocumentPlugin</code> (calling HTTP microservice).
              </p>
              <div className="bg-slate-50 rounded-lg p-3 text-xs text-slate-700 space-y-1 border border-slate-200/80">
                <div className="font-semibold text-slate-800 flex items-center gap-1.5 text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
                  Immediate Value:
                </div>
                <p className="text-[11px] text-slate-600">Gosu developers code all PCF screens, rules, and bundle commits locally. Switching to production is just changing 1 line in <code>plugins.xml</code>.</p>
              </div>
            </div>

            {/* Principle 3 */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs hover:border-indigo-200 transition-colors space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded bg-amber-100 flex items-center justify-center text-amber-800 font-bold text-xs">
                    03
                  </div>
                  <h3 className="font-semibold text-slate-900 text-sm">
                    Confidence-Gated Deterministic Routing
                  </h3>
                </div>
                <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold">
                  Safe Boundary
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Probabilistic AI must never directly execute financial binds. Gosu wraps AI output in a deterministic 3-tier Confidence Gate: Auto-Accept (&gt;92%), PCF Underwriter Work Queue (75-92%), and Hard Fallback (&lt;75%).
              </p>
              <div className="bg-slate-50 rounded-lg p-3 text-xs text-slate-700 space-y-1 border border-slate-200/80">
                <div className="font-semibold text-slate-800 flex items-center gap-1.5 text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
                  Immediate Value:
                </div>
                <p className="text-[11px] text-slate-600">Ensures zero hallucinated policies are bound. Underwriters retain auditability and manual override authority directly in PCF.</p>
              </div>
            </div>

            {/* Principle 4 */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs hover:border-indigo-200 transition-colors space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded bg-purple-100 flex items-center justify-center text-purple-800 font-bold text-xs">
                    04
                  </div>
                  <h3 className="font-semibold text-slate-900 text-sm">
                    Synthetic Golden Insurance Dataset
                  </h3>
                </div>
                <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-800 text-[10px] font-bold">
                  QA & Eval Foundation
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                QA constructs a 200+ document synthetic repository (ACORD 125, ACORD 130, Loss Runs, Certificates, Endorsement letters) with ground-truth labels and edge cases (blurry scans, missing signatures, contradictory payrolls).
              </p>
              <div className="bg-slate-50 rounded-lg p-3 text-xs text-slate-700 space-y-1 border border-slate-200/80">
                <div className="font-semibold text-slate-800 flex items-center gap-1.5 text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" />
                  Immediate Value:
                </div>
                <p className="text-[11px] text-slate-600">AI engineers benchmark extraction precision/recall and QA automates end-to-end regression without waiting for sanitized production data.</p>
              </div>
            </div>
          </div>

          {/* Quick CTA to jump into details */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Explore the 8 AI Document Specifications
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Inspect inputs, outputs, Gosu plugin signatures, confidence formulas, and offline isolation percentages.
              </p>
            </div>
            <button
              onClick={() => onNavigateToTab('modules')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition shrink-0 shadow-xs"
            >
              <span>Explore The 8 Modules</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* VIEW 2: Bottleneck & Isolation Matrix */}
      {selectedConstraintView === 'bottlenecks' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                Where Are The Real Bottlenecks vs. What Can We De-Risk in Isolation?
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                This matrix separates what is 100% buildable offline vs what strictly requires live Guidewire or Cloud AI environments.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border border-slate-200 rounded-lg overflow-hidden">
                <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="p-3">Project Component</th>
                    <th className="p-3">Environment Requirement</th>
                    <th className="p-3">Isolation Readiness</th>
                    <th className="p-3">Zero-Access De-Risking Strategy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-600">
                  <tr className="hover:bg-slate-50/70">
                    <td className="p-3 font-medium text-slate-900">
                      1. AI Module API Contracts & Schemas
                    </td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        Zero Access Needed
                      </span>
                    </td>
                    <td className="p-3 font-semibold text-emerald-600">100% Offline</td>
                    <td className="p-3">Draft OpenAPI 3.0 YAML with request/response samples for all 8 modules.</td>
                  </tr>

                  <tr className="hover:bg-slate-50/70">
                    <td className="p-3 font-medium text-slate-900">
                      2. Gosu Data Mappers & Entity Builders
                    </td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        Local Java/Gosu IDE
                      </span>
                    </td>
                    <td className="p-3 font-semibold text-emerald-600">90% Offline</td>
                    <td className="p-3">Write Gosu classes against standard Guidewire base entity DTOs with mock bundle helpers.</td>
                  </tr>

                  <tr className="hover:bg-slate-50/70">
                    <td className="p-3 font-medium text-slate-900">
                      3. Synthetic Golden Test Corpus
                    </td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        Zero Access Needed
                      </span>
                    </td>
                    <td className="p-3 font-semibold text-emerald-600">100% Offline</td>
                    <td className="p-3">Generate synthetic ACORD, Loss Runs, and Dec sheets with ground-truth JSON labels.</td>
                  </tr>

                  <tr className="hover:bg-slate-50/70">
                    <td className="p-3 font-medium text-slate-900">
                      4. Standalone AI Pipelines (OCR, DocGen)
                    </td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800">
                        AI API Sandbox Only
                      </span>
                    </td>
                    <td className="p-3 font-semibold text-indigo-600">85% Offline</td>
                    <td className="p-3">Develop Python/Node microservices containerized in Docker; benchmark precision/recall.</td>
                  </tr>

                  <tr className="hover:bg-slate-50/70">
                    <td className="p-3 font-medium text-slate-900">
                      5. PCF Screen Widgets & Underwriter Queue
                    </td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800">
                        Guidewire Studio Mocks
                      </span>
                    </td>
                    <td className="p-3 font-semibold text-indigo-600">80% Offline</td>
                    <td className="p-3">Design PCF XML files and PageHelper classes backed by <code>MockDocumentPlugin</code>.</td>
                  </tr>

                  <tr className="hover:bg-amber-50/40 bg-amber-50/20">
                    <td className="p-3 font-medium text-slate-900 flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-amber-600" />
                      6. DMS & Storage Plugin Binding
                    </td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                        Guidewire Dev Instance
                      </span>
                    </td>
                    <td className="p-3 font-semibold text-amber-700">Requires Live PC</td>
                    <td className="p-3">Isolate to Phase 2 (Week 9+). Mock byte streams locally until DMS sandbox is live.</td>
                  </tr>

                  <tr className="hover:bg-amber-50/40 bg-amber-50/20">
                    <td className="p-3 font-medium text-slate-900 flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-amber-600" />
                      7. Bundle Commit & DB Concurrency Lock
                    </td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                        Guidewire PolicyCenter DB
                      </span>
                    </td>
                    <td className="p-3 font-semibold text-amber-700">Requires Live PC</td>
                    <td className="p-3">Architect staging entity (<code>AIDocumentStaging</code>) to avoid locking active PolicyPeriod during async callbacks.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: Probabilistic AI vs Deterministic Gosu Bridge */}
      {selectedConstraintView === 'bridge' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs space-y-6">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Bridging Probabilistic AI Decisions with Deterministic Gosu Rules
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Insurance core platforms like PolicyCenter require 100% deterministic reproducibility, audit trails, and strict transaction locks. Here is how the Anti-Corruption Layer (ACL) and Confidence Routing Engine safely bridges the two worlds.
              </p>
            </div>

            {/* Architecture Flowchart Diagram */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-white space-y-5 font-mono text-xs overflow-x-auto">
              <div className="text-slate-400 text-[10px] uppercase tracking-wider font-sans font-bold flex items-center gap-2">
                <Workflow className="w-4 h-4 text-indigo-400" />
                Integration Architecture Topology
              </div>

              {/* Steps Visual */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-center">
                {/* Step 1 */}
                <div className="bg-slate-800/90 border border-slate-700 rounded-lg p-3 space-y-2">
                  <div className="text-cyan-400 font-bold text-xs">1. Inbound Ingestion</div>
                  <div className="text-slate-300 text-[11px] font-sans">
                    Broker Portal / Email Upload / PCF Drag & Drop
                  </div>
                  <div className="px-2 py-1 rounded bg-slate-900 text-[10px] text-slate-400">
                    Raw PDF / TIFF Bytes
                  </div>
                </div>

                {/* Step 2 */}
                <div className="bg-slate-800/90 border border-indigo-800 rounded-lg p-3 space-y-2">
                  <div className="text-indigo-300 font-bold text-xs">2. AI Microservices</div>
                  <div className="text-slate-300 text-[11px] font-sans">
                    Classification, OCR, Validation, Extraction
                  </div>
                  <div className="px-2 py-1 rounded bg-indigo-950 text-[10px] text-indigo-300 border border-indigo-800">
                    Probabilistic JSON + Confidence (e.g. 0.94)
                  </div>
                </div>

                {/* Step 3 */}
                <div className="bg-slate-800/90 border border-amber-800 rounded-lg p-3 space-y-2">
                  <div className="text-amber-300 font-bold text-xs">3. Gosu Confidence Gate</div>
                  <div className="text-slate-300 text-[11px] font-sans">
                    Anti-Corruption Layer (ACL) & Threshold Routing
                  </div>
                  <div className="px-2 py-1 rounded bg-amber-950 text-[10px] text-amber-300 border border-amber-800">
                    &gt;92% | 75-92% | &lt;75%
                  </div>
                </div>

                {/* Step 4 */}
                <div className="bg-slate-800/90 border border-emerald-800 rounded-lg p-3 space-y-2">
                  <div className="text-emerald-300 font-bold text-xs">4. Guidewire PolicyCenter</div>
                  <div className="text-slate-300 text-[11px] font-sans">
                    Auto-Bind OR Underwriter PCF Queue
                  </div>
                  <div className="px-2 py-1 rounded bg-emerald-950 text-[10px] text-emerald-300 border border-emerald-800">
                    Deterministic Entity Commit
                  </div>
                </div>
              </div>

              {/* Threshold Rules Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-800 font-sans">
                <div className="bg-emerald-950/40 border border-emerald-800/60 rounded-lg p-3 space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold text-emerald-300">
                    <span>Tier 1: High Confidence (&gt;92%)</span>
                    <span className="px-1.5 py-0.5 rounded bg-emerald-900/60 text-[10px]">Straight-Through</span>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    Gosu automatically creates entities (Vehicles, Locations, Coverages) in <code>bundle</code> and advances Submission to Quote status without manual touch.
                  </p>
                </div>

                <div className="bg-amber-950/40 border border-amber-800/60 rounded-lg p-3 space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold text-amber-300">
                    <span>Tier 2: Ambiguous (75% - 92%)</span>
                    <span className="px-1.5 py-0.5 rounded bg-amber-900/60 text-[10px]">Human-In-The-Loop</span>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    Gosu populates a staging DTO and triggers a Guidewire <code>Activity</code> assigned to Underwriter queue. Underwriter validates OCR diffs in PCF before commit.
                  </p>
                </div>

                <div className="bg-rose-950/40 border border-rose-800/60 rounded-lg p-3 space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold text-rose-300">
                    <span>Tier 3: Low (&lt;75%) / Error</span>
                    <span className="px-1.5 py-0.5 rounded bg-rose-900/60 text-[10px]">Hard Fallback</span>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    AI output is discarded from automated fields. Standard manual PolicyCenter document intake workflow executes with no corrupted data written.
                  </p>
                </div>
              </div>
            </div>

            {/* Test it live button */}
            <div className="flex justify-end">
              <button
                onClick={() => onNavigateToTab('simulator')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition shadow-xs"
              >
                <span>Try the Live Confidence Router Simulator</span>
                <ArrowRight className="w-3.5 h-3.5 text-indigo-300" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
