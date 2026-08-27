import { PhasingMilestone } from '../types';

export const PHASING_MILESTONES: PhasingMilestone[] = [
  {
    phaseNumber: 0,
    phaseName: 'Phase 0: Offline Zero-Access Spec & Contract Freeze',
    durationWeeks: 'Weeks 1 - 4',
    environmentAccessLevel: 'Zero Access (100% Mocked)',
    accessLevelBadgeColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    objectives: [
      'De-risk 80% of project uncertainty without touching a live Guidewire or AI Cloud environment',
      'Establish strict OpenAPI 3.0 schemas for all 8 AI modules',
      'Define standard Guidewire Gosu Plugin Interfaces and DTOs',
      'Assemble a 200+ file Synthetic Golden Dataset for offline testing'
    ],
    deliverables: [
      'Complete Git repository with OpenAPI 3.0 YAML/JSON contracts',
      'Gosu Interface Definitions (`IDocumentClassificationPlugin`, `IOcrPlugin`, etc.)',
      'Dockerized Mock Server (Prism / WireMock) delivering realistic simulated payloads',
      'Synthetic Insurance PDF corpus (ACORD 125/130, Loss Runs, Dec Sheets)'
    ],
    exitCriteria: [
      'All 4 disciplines (Architects, Gosu Devs, AI Eng, QA) formally sign off on OpenAPI contracts',
      'Contract validation tests pass 100% against mock server'
    ],
    deRiskingHighlights: [
      'Zero dollar spent on cloud GPU/Guidewire license hours while contracts are formalized',
      'Prevents 90% of downstream integration mismatch errors'
    ]
  },
  {
    phaseNumber: 1,
    phaseName: 'Phase 1: Local Mock Harness & Dual Pipeline Development',
    durationWeeks: 'Weeks 5 - 8',
    environmentAccessLevel: 'Isolated AI APIs Only',
    accessLevelBadgeColor: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    objectives: [
      'Gosu developers build business rules, PCF screens, and unit tests against mock plugin stubs',
      'AI team builds and tunes the 8 standalone microservices against the frozen contracts',
      'QA builds automated contract and accuracy test suites'
    ],
    deliverables: [
      'Gosu mapping library with 100% unit test coverage against synthetic payloads',
      'PCF UI component templates (Review Modals, Confidence Badges, Summary Cards)',
      'Standalone AI microservices passing >90% precision/recall on synthetic golden dataset',
      'Automated Pact contract test suite'
    ],
    exitCriteria: [
      'Gosu unit test suite passes green in isolated local build',
      'AI microservices meet minimum latency (<1.5s) and accuracy (>90%) thresholds'
    ],
    deRiskingHighlights: [
      'Gosu and AI development proceed at full speed in parallel without either blocking the other'
    ]
  },
  {
    phaseNumber: 2,
    phaseName: 'Phase 2: Limited Sandbox Spike & Point-to-Point Integration',
    durationWeeks: 'Weeks 9 - 12',
    environmentAccessLevel: 'Guidewire Dev Sandbox',
    accessLevelBadgeColor: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    objectives: [
      'First deployment into a live Guidewire PolicyCenter Dev/Sandbox instance',
      'Swap Mock Plugins for live REST HTTP client plugins pointing to AI Dev cluster',
      'Verify Guidewire Plugin registration, PCF rendering, and Document Management (DMS) storage'
    ],
    deliverables: [
      'Configured `plugins.xml` in Guidewire PolicyCenter dev branch',
      'Point-to-point end-to-end trace from PCF Document Upload -> REST Call -> Bundle Commit',
      'Integration spike report detailing any latency bottlenecks or bundle concurrency locks'
    ],
    exitCriteria: [
      'Underwriter can upload an ACORD 125 in PCF and view extracted vehicles/locations committed to PolicyPeriod',
      'Roundtrip latency for interactive modules is under 2.5 seconds'
    ],
    deRiskingHighlights: [
      'Catches Guidewire-specific lifecycle quirks early in sandbox before enterprise staging'
    ]
  },
  {
    phaseNumber: 3,
    phaseName: 'Phase 3: Dual-Harness End-to-End Hardening & Gosu Rules',
    durationWeeks: 'Weeks 13 - 16',
    environmentAccessLevel: 'Integrated Test Env',
    accessLevelBadgeColor: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
    objectives: [
      'Connect all 8 AI modules in sequence within standard Guidewire Job workflows (Submission, Quote, Bind, Issue)',
      'Implement probabilistic-to-deterministic confidence routing and Underwriter Work Queue exceptions',
      'Conduct rigorous load, security, PII redaction, and disaster recovery testing'
    ],
    deliverables: [
      'Fully hardened Gosu rule engine with Confidence Gate logic',
      'Underwriter exception handling PCF screens for low-confidence documents (<90%)',
      'Load test benchmark report handling 500 documents/hour',
      'Security and SOC2 / PII compliance validation report'
    ],
    exitCriteria: [
      'Zero unhandled Gosu exceptions across 1,000 synthetic submission test runs',
      'Automatic fallback to manual underwriter review triggers reliably on any AI API timeout or low confidence'
    ],
    deRiskingHighlights: [
      'Full transactional integrity: AI failures never corrupt Guidewire PolicyPeriod state'
    ]
  },
  {
    phaseNumber: 4,
    phaseName: 'Phase 4: Shadow Mode, Calibration & Pilot Rollout',
    durationWeeks: 'Weeks 17+',
    environmentAccessLevel: 'Pre-Prod / Pilot',
    accessLevelBadgeColor: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
    objectives: [
      'Deploy in Shadow Mode (AI processes production documents in background without altering bind decisions)',
      'Calibrate confidence score thresholds against real underwriter acceptance patterns',
      'Progressively enable auto-acceptance for high-volume, low-risk commercial lines'
    ],
    deliverables: [
      'Confidence calibration dashboard comparing AI predictions to actual underwriter decisions',
      'Production deployment playbook and rollback runbook',
      'Pilot rollout to 1 commercial insurance line of business (e.g. Commercial Auto)'
    ],
    exitCriteria: [
      'Shadow mode concordance rate >96% against senior underwriter determinations',
      'Underwriting efficiency gain >40% cycle time reduction on document intake'
    ],
    deRiskingHighlights: [
      'Zero financial risk to insurer during pilot through shadow-mode calibration'
    ]
  }
];
