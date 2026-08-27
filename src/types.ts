export type RoleType = 'architect' | 'developer' | 'qa' | 'lead';

export interface AIModule {
  id: string;
  name: string;
  category: 'Ingestion & Processing' | 'Generation & Issuance' | 'Quality & Intelligence';
  shortDesc: string;
  description: string;
  probabilisticAspect: string;
  deterministicAspect: string;
  isolationScore: number; // 0 to 100 (% of work doable offline without Guidewire)
  requiresLiveGuidewireFor: string[];
  mockableOffline: string[];
  guidewireIntegrationPoint: {
    type: 'Gosu Plugin' | 'PCF Screen Action' | 'Event Fired Rule' | 'Batch Process' | 'Edge API';
    targetClass: string;
    description: string;
  };
  samplePayload: {
    request: Record<string, any>;
    response: Record<string, any>;
  };
  gosuStubSnippet: string;
  contractSchema: string;
  deRiskingStrategy: string[];
  confidenceThresholds: {
    autoAccept: number;
    underwriterReview: number;
    hardReject: number;
  };
  qaTestFocus: string[];
}

export interface RoleRoadmap {
  id: RoleType;
  title: string;
  roleDescription: string;
  iconName: string;
  coreResponsibilities: string[];
  offlineDeliverables: string[];
  liveAccessRequirements: string[];
  keyRisksAndMitigations: {
    risk: string;
    mitigation: string;
  }[];
  stepByStepGuide: {
    phase: string;
    action: string;
    output: string;
    dependency: string;
  }[];
}

export interface PhasingMilestone {
  phaseNumber: number;
  phaseName: string;
  durationWeeks: string;
  environmentAccessLevel: 'Zero Access (100% Mocked)' | 'Isolated AI APIs Only' | 'Guidewire Dev Sandbox' | 'Integrated Test Env' | 'Pre-Prod / Pilot';
  accessLevelBadgeColor: string;
  objectives: string[];
  deliverables: string[];
  exitCriteria: string[];
  deRiskingHighlights: string[];
}

export interface SimulationResult {
  documentId: string;
  documentType: string;
  aiConfidence: number;
  routingDecision: 'AUTO_BIND_OR_STORE' | 'MANUAL_UNDERWRITER_PCF_QUEUE' | 'RULE_ENGINE_REJECT_RETRY';
  gosuExecutionLog: string[];
  pcfActionTriggered: string;
  auditTrailEntry: {
    timestamp: string;
    policyNumber: string;
    action: string;
    actor: string;
    confidence: number;
  };
}
