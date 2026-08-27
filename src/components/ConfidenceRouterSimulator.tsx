import React, { useState } from 'react';
import {
  Cpu,
  Play,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Sliders,
  Terminal
} from 'lucide-react';
import { SimulationResult } from '../types';

interface DocumentScenario {
  id: string;
  title: string;
  documentType: string;
  defaultConfidence: number;
  description: string;
  extractedSnippet: string;
  anomaliesDetected: string[];
}

const SAMPLE_SCENARIOS: DocumentScenario[] = [
  {
    id: 'acord-125-clean',
    title: 'ACORD 125 Commercial Property (High Quality PDF)',
    documentType: 'ACORD125',
    defaultConfidence: 0.96,
    description: 'Clean digital vector PDF application with complete address, tax ID, and building schedules.',
    extractedSnippet: 'Insured: Apex Logistics Global LLC | TaxID: 88-192841 | Location 1: 1420 Industrial Blvd, Seattle WA | Building: $2,500,000',
    anomaliesDetected: []
  },
  {
    id: 'loss-run-blurry',
    title: 'Prior Carrier Loss Run (Blurry Scan / Skewed)',
    documentType: 'LossRunReport',
    defaultConfidence: 0.84,
    description: '3-year loss run scanned at 150 DPI with faint table gridlines and partially clipped claim dates.',
    extractedSnippet: 'Carrier: Hartford | Total Incurred: $14,200? | Claim Count: 2 (1 open, 1 closed) | Paid: $9,800',
    anomaliesDetected: ['Low OCR character certainty on Claim #2 paid dollar amount ($9,800 vs $9,300)']
  },
  {
    id: 'wc-payroll-spike',
    title: 'Workers Comp Payroll Schedule (Anomalous Surge)',
    documentType: 'ACORD130',
    defaultConfidence: 0.64,
    description: 'Declared payroll exceeds prior policy renewal term by 177% with unclassified subcontracting expenses.',
    extractedSnippet: 'Class Code 5183: Payroll $1,250,000 | Prior Year: $450,000 | Subcontractor Cost: $340,000 (No COI attached)',
    anomaliesDetected: [
      'Payroll growth surge exceeds automated underwriting threshold (>50%)',
      'Missing certificates of insurance for uninsured subcontractors'
    ]
  },
  {
    id: 'coi-lease-request',
    title: 'ACORD 25 Certificate of Insurance Request',
    documentType: 'CertificateOfInsurance',
    defaultConfidence: 0.93,
    description: 'Standard lease contract request naming landlord as Additional Insured with primary/non-contributory wording.',
    extractedSnippet: 'Holder: Port of Seattle | GL Limit: $1M/$2M | Endorsements Requested: CG 20 11 (Landlord), CG 24 04 (Waiver)',
    anomaliesDetected: []
  }
];

export const ConfidenceRouterSimulator: React.FC = () => {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(SAMPLE_SCENARIOS[0].id);
  const [confidenceScore, setConfidenceScore] = useState<number>(SAMPLE_SCENARIOS[0].defaultConfidence * 100);
  const [autoAcceptThreshold, setAutoAcceptThreshold] = useState<number>(90);
  const [underwriterReviewThreshold, setUnderwriterReviewThreshold] = useState<number>(75);
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  const currentScenario =
    SAMPLE_SCENARIOS.find((s) => s.id === selectedScenarioId) || SAMPLE_SCENARIOS[0];

  const handleScenarioChange = (scenarioId: string) => {
    setSelectedScenarioId(scenarioId);
    const scen = SAMPLE_SCENARIOS.find((s) => s.id === scenarioId);
    if (scen) {
      setConfidenceScore(Math.round(scen.defaultConfidence * 100));
      setSimulationResult(null);
    }
  };

  const handleRunSimulation = () => {
    setIsSimulating(true);

    setTimeout(() => {
      const conf = confidenceScore / 100;
      let decision: SimulationResult['routingDecision'] = 'RULE_ENGINE_REJECT_RETRY';
      let pcfAction = '';
      const logs: string[] = [];

      logs.push(`[Gosu Trace 00:00:001] Inbound document received: ${currentScenario.documentType} (DocID: doc:98210)`);
      logs.push(`[Gosu Trace 00:00:012] Anti-Corruption Layer: Invoking IDocumentAIService.evaluate()`);
      logs.push(`[Gosu Trace 00:00:140] AI Response parsed into Gosu DTO: Confidence=${(conf * 100).toFixed(1)}%`);

      if (conf >= autoAcceptThreshold / 100 && currentScenario.anomaliesDetected.length === 0) {
        decision = 'AUTO_BIND_OR_STORE';
        pcfAction = 'PolicyPeriod.addEntitiesToBundle() -> AutoAdvanceToQuote() -> PCF Refresh';
        logs.push(`[Gosu Trace 00:00:155] Confidence Gate: ${(conf * 100).toFixed(1)}% >= Threshold (${autoAcceptThreshold}%). Auto-Accept Approved.`);
        logs.push(`[Gosu Trace 00:00:180] Bundling entities: Populating Location 1 & Coverages into active PolicyPeriod.`);
        logs.push(`[Gosu Trace 00:00:210] Transaction committed successfully to PolicyCenter DB.`);
      } else if (conf >= underwriterReviewThreshold / 100 || currentScenario.anomaliesDetected.length > 0) {
        decision = 'MANUAL_UNDERWRITER_PCF_QUEUE';
        pcfAction = 'Create Underwriting Activity (Pattern: TC_DOCUMENT_VERIFICATION) -> Route to UW Queue';
        logs.push(`[Gosu Trace 00:00:155] Confidence Gate: Ambiguous confidence (${(conf * 100).toFixed(1)}%) or anomalies detected.`);
        logs.push(`[Gosu Trace 00:00:175] Writing extracted data to temporary staging entity 'AIDocumentStaging'.`);
        logs.push(`[Gosu Trace 00:00:195] Generating Guidewire Activity assigned to CommercialLinesUnderwritingQueue.`);
        logs.push(`[Gosu Trace 00:00:220] Underwriter will review extraction diff in PCF 'DocumentDetailsPopup' before final commit.`);
      } else {
        decision = 'RULE_ENGINE_REJECT_RETRY';
        pcfAction = 'Halt automated extraction -> Log warning in AuditLog -> Notify submitter';
        logs.push(`[Gosu Trace 00:00:155] Confidence Gate: ${(conf * 100).toFixed(1)}% is BELOW minimum threshold (${underwriterReviewThreshold}%).`);
        logs.push(`[Gosu Trace 00:00:168] Automated mapping aborted. Zero changes made to PolicyPeriod bundle.`);
        logs.push(`[Gosu Trace 00:00:190] Falling back to standard manual document intake pipeline.`);
      }

      setSimulationResult({
        documentId: 'doc:98210',
        documentType: currentScenario.documentType,
        aiConfidence: conf,
        routingDecision: decision,
        gosuExecutionLog: logs,
        pcfActionTriggered: pcfAction,
        auditTrailEntry: {
          timestamp: new Date().toISOString(),
          policyNumber: 'PC-9844210',
          action: decision,
          actor: decision === 'AUTO_BIND_OR_STORE' ? 'SYSTEM_AI_AUTO' : 'GOSU_ROUTING_ENGINE',
          confidence: conf
        }
      });
      setIsSimulating(false);
    }, 400);
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Header Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-2">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
          <Cpu className="w-5 h-5 text-indigo-600" />
          Probabilistic-to-Deterministic Confidence Router Simulator
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-4xl">
          Test how Guidewire PolicyCenter's Gosu rules engine consumes probabilistic AI outputs and safely enforces deterministic transaction gates, human-in-the-loop work queues, and zero-loss fallbacks.
        </p>
      </div>

      {/* Interactive Controls & Scenario Selection */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: Configuration Controls */}
        <div className="lg:col-span-5 space-y-4">
          {/* Scenario Selector */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs space-y-3">
            <label className="text-[10px] font-bold text-slate-900 uppercase tracking-widest block">
              1. Select Test Insurance Document
            </label>
            <div className="space-y-2">
              {SAMPLE_SCENARIOS.map((scen) => (
                <button
                  key={scen.id}
                  onClick={() => handleScenarioChange(scen.id)}
                  className={`w-full text-left p-3 rounded-xl border transition text-xs flex flex-col gap-1 ${
                    selectedScenarioId === scen.id
                      ? 'bg-slate-50 border-indigo-600 shadow-xs ring-1 ring-indigo-600 text-slate-900 font-medium'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="font-bold flex items-center justify-between">
                    <span>{scen.title}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 font-mono text-slate-700">
                      {scen.documentType}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 line-clamp-1">
                    {scen.description}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Sliders Box */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-bold text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-indigo-600" />
                2. Calibrate Thresholds
              </label>
              <span className="text-xs font-bold text-indigo-600 font-mono">
                AI Output: {confidenceScore}%
              </span>
            </div>

            {/* AI Confidence Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-slate-600 font-medium">
                <span>Simulated AI Model Confidence</span>
                <span className="font-mono font-bold text-slate-900">{confidenceScore}%</span>
              </div>
              <input
                type="range"
                min="20"
                max="100"
                value={confidenceScore}
                onChange={(e) => setConfidenceScore(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>

            {/* Auto Accept Threshold Slider */}
            <div className="space-y-1 pt-2 border-t border-slate-100">
              <div className="flex justify-between text-xs text-slate-600 font-medium">
                <span>Gosu Auto-Accept Cutoff</span>
                <span className="font-mono text-emerald-700 font-bold">&ge; {autoAcceptThreshold}%</span>
              </div>
              <input
                type="range"
                min="70"
                max="98"
                value={autoAcceptThreshold}
                onChange={(e) => setAutoAcceptThreshold(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
            </div>

            {/* Underwriter Review Cutoff */}
            <div className="space-y-1 pt-2 border-t border-slate-100">
              <div className="flex justify-between text-xs text-slate-600 font-medium">
                <span>Gosu Underwriter Queue Cutoff</span>
                <span className="font-mono text-amber-700 font-bold">&ge; {underwriterReviewThreshold}%</span>
              </div>
              <input
                type="range"
                min="40"
                max="85"
                value={underwriterReviewThreshold}
                onChange={(e) => setUnderwriterReviewThreshold(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
              />
            </div>

            {/* Action Button */}
            <button
              onClick={handleRunSimulation}
              disabled={isSimulating}
              className="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition flex items-center justify-center gap-2 shadow-xs disabled:opacity-50 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>{isSimulating ? 'Executing Gosu Decision Tree...' : 'Execute Gosu Routing Simulation'}</span>
            </button>
          </div>
        </div>

        {/* Right Column: Live Output & Gosu Logs */}
        <div className="lg:col-span-7 space-y-4">
          {/* Selected Document Data Card */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
            <span className="font-bold text-slate-900 uppercase tracking-wider block">
              Inbound Document Payload Snapshot
            </span>
            <p className="font-mono bg-white p-2.5 rounded-lg border border-slate-200 text-slate-700">
              {currentScenario.extractedSnippet}
            </p>
            {currentScenario.anomaliesDetected.length > 0 && (
              <div className="flex items-start gap-1.5 text-amber-900 bg-amber-50 p-2 rounded-lg border border-amber-200">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Anomaly Flag:</strong> {currentScenario.anomaliesDetected.join('; ')}
                </span>
              </div>
            )}
          </div>

          {/* Decision Box */}
          {simulationResult ? (
            <div className="space-y-4">
              {/* Outcome Badge Card */}
              <div className={`p-4 rounded-xl border flex items-center justify-between ${
                simulationResult.routingDecision === 'AUTO_BIND_OR_STORE'
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : simulationResult.routingDecision === 'MANUAL_UNDERWRITER_PCF_QUEUE'
                  ? 'bg-amber-50 border-amber-300 text-amber-950'
                  : 'bg-rose-50 border-rose-300 text-rose-950'
              }`}>
                <div className="flex items-center gap-3">
                  {simulationResult.routingDecision === 'AUTO_BIND_OR_STORE' && (
                    <CheckCircle className="w-6 h-6 text-emerald-600" />
                  )}
                  {simulationResult.routingDecision === 'MANUAL_UNDERWRITER_PCF_QUEUE' && (
                    <AlertTriangle className="w-6 h-6 text-amber-600" />
                  )}
                  {simulationResult.routingDecision === 'RULE_ENGINE_REJECT_RETRY' && (
                    <XCircle className="w-6 h-6 text-rose-600" />
                  )}

                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-bold block opacity-80">
                      Gosu Deterministic Routing Decision
                    </span>
                    <h4 className="text-sm sm:text-base font-bold">
                      {simulationResult.routingDecision === 'AUTO_BIND_OR_STORE' && 'Tier 1: Straight-Through Auto-Accept'}
                      {simulationResult.routingDecision === 'MANUAL_UNDERWRITER_PCF_QUEUE' && 'Tier 2: Underwriter PCF Review Queue'}
                      {simulationResult.routingDecision === 'RULE_ENGINE_REJECT_RETRY' && 'Tier 3: Hard Fallback to Manual Intake'}
                    </h4>
                  </div>
                </div>

                <div className="text-right font-mono text-xs">
                  <span className="opacity-80 block text-[10px]">Confidence</span>
                  <span className="font-bold text-sm">{(simulationResult.aiConfidence * 100).toFixed(1)}%</span>
                </div>
              </div>

              {/* PCF Action Triggered */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5 text-xs shadow-xs">
                <span className="font-bold text-indigo-600 uppercase tracking-wider block text-[10px]">
                  Guidewire PCF & Workflow Action Executed:
                </span>
                <p className="font-mono text-slate-800 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  {simulationResult.pcfActionTriggered}
                </p>
              </div>

              {/* Gosu Execution Trace Log */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-xs font-mono text-slate-300 space-y-2">
                <div className="flex items-center justify-between text-slate-400 text-[11px] pb-1 border-b border-slate-800">
                  <span className="flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                    Gosu Runtime Execution Trace
                  </span>
                  <span>Thread: gw-worker-ai-7</span>
                </div>
                <div className="space-y-1 max-h-48 overflow-y-auto">
                  {simulationResult.gosuExecutionLog.map((log, i) => (
                    <div key={i} className="text-slate-300 leading-relaxed">
                      {log}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-dashed border-slate-300 rounded-xl p-12 text-center text-slate-400 text-xs space-y-2 shadow-xs">
              <Play className="w-8 h-8 text-slate-400 mx-auto stroke-1" />
              <p className="font-medium text-slate-700">
                Click "Execute Gosu Routing Simulation" to trigger the deterministic decision tree.
              </p>
              <p className="text-[11px]">
                Watch how Gosu checks confidence thresholds and handles anomalies.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
