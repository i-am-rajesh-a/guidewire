import React, { useState } from 'react';
import { X, Download, Copy, Check, FileText } from 'lucide-react';
import { AI_MODULES } from '../data/modulesData';
import { ROLE_ROADMAPS } from '../data/rolesData';
import { PHASING_MILESTONES } from '../data/phasingData';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState<boolean>(false);
  const [exportFormat, setExportFormat] = useState<'markdown' | 'json'>('markdown');

  if (!isOpen) return null;

  const generateMarkdownBlueprint = () => {
    return `# Guidewire PolicyCenter AI Document Automation: Implementation Strategy & Architecture Blueprint

## Executive Constraint Summary
- **Primary Constraint**: Limited early access to live Guidewire PolicyCenter, AI APIs, and Dev Environments.
- **Architectural Mandate**: 100% Contract-First (OpenAPI 3.0), Dual-Harness Gosu Plugins (Mock vs REST), and Confidence-Gated Deterministic Routing.
- **Offline De-Risking Index**: 88% of total design and code can be executed in isolation prior to environment provisioning.

---

## 1. The 8 AI Document Automation Modules
${AI_MODULES.map(
  (m) => `
### ${m.name}
- **Category**: ${m.category}
- **Isolation Readiness**: ${m.isolationScore}% Offline Feasible
- **Guidewire Hook**: ${m.guidewireIntegrationPoint.type} (\`${m.guidewireIntegrationPoint.targetClass}\`)
- **Probabilistic Aspect**: ${m.probabilisticAspect}
- **Deterministic Aspect**: ${m.deterministicAspect}
- **Confidence Thresholds**: Auto-Accept >${(m.confidenceThresholds.autoAccept * 100).toFixed(0)}% | UW Review ${(m.confidenceThresholds.underwriterReview * 100).toFixed(0)}% - ${(m.confidenceThresholds.autoAccept * 100).toFixed(0)}% | Reject <${(m.confidenceThresholds.hardReject * 100).toFixed(0)}%
- **Week 1-4 De-risking Action**: ${m.deRiskingStrategy.join('; ')}
`
).join('\n')}

---

## 2. Multi-Discipline Role Framework
${ROLE_ROADMAPS.map(
  (r) => `
### Discipline: ${r.title}
- **Core Role**: ${r.roleDescription}
- **Offline Deliverables (Zero-Access)**:
${r.offlineDeliverables.map((d) => `  * ${d}`).join('\n')}
- **Gated Live Access Requirements**:
${r.liveAccessRequirements.map((l) => `  * ${l}`).join('\n')}
`
).join('\n')}

---

## 3. Phased Implementation Roadmap
${PHASING_MILESTONES.map(
  (p) => `
### Phase ${p.phaseNumber}: ${p.phaseName} (${p.durationWeeks})
- **Environment Access Level**: ${p.environmentAccessLevel}
- **Key Deliverables**: ${p.deliverables.join('; ')}
- **Exit Criteria**: ${p.exitCriteria.join('; ')}
`
).join('\n')}
`;
  };

  const generateJsonBlueprint = () => {
    return JSON.stringify(
      {
        project: 'Guidewire AI Document Automation Implementation Blueprint',
        version: '1.0.0',
        metadata: {
          generatedAt: new Date().toISOString(),
          primaryConstraint: 'Limited environment access'
        },
        modules: AI_MODULES,
        roles: ROLE_ROADMAPS,
        phasing: PHASING_MILESTONES
      },
      null,
      2
    );
  };

  const exportText =
    exportFormat === 'markdown' ? generateMarkdownBlueprint() : generateJsonBlueprint();

  const handleCopy = () => {
    navigator.clipboard.writeText(exportText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([exportText], {
      type: exportFormat === 'markdown' ? 'text/markdown' : 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download =
      exportFormat === 'markdown'
        ? 'Guidewire-AI-Document-Strategy-Blueprint.md'
        : 'Guidewire-AI-Document-Strategy-Blueprint.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full shadow-2xl flex flex-col max-h-[85vh] overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-indigo-600" />
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Export Complete Architecture Blueprint
              </h3>
              <p className="text-xs text-slate-500">
                Shareable document containing all 8 module specs, Gosu patterns, and role roadmaps.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Format Selector */}
        <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700">Format:</span>
            <div className="flex rounded-lg bg-slate-200 p-0.5 font-medium">
              <button
                onClick={() => setExportFormat('markdown')}
                className={`px-3 py-1 rounded-md transition cursor-pointer ${
                  exportFormat === 'markdown'
                    ? 'bg-white text-slate-900 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Markdown (.md)
              </button>
              <button
                onClick={() => setExportFormat('json')}
                className={`px-3 py-1 rounded-md transition cursor-pointer ${
                  exportFormat === 'json'
                    ? 'bg-white text-slate-900 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                JSON Schema (.json)
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 transition font-medium shadow-xs cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
              <span>{copied ? 'Copied!' : 'Copy to Clipboard'}</span>
            </button>
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition font-semibold shadow-xs cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download File</span>
            </button>
          </div>
        </div>

        {/* Content Viewer */}
        <div className="p-5 flex-1 overflow-y-auto bg-slate-900 text-slate-200 font-mono text-xs leading-relaxed">
          <pre className="whitespace-pre-wrap">{exportText}</pre>
        </div>
      </div>
    </div>
  );
};
