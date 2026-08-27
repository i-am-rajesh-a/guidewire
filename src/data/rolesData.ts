import { RoleRoadmap } from '../types';

export const ROLE_ROADMAPS: RoleRoadmap[] = [
  {
    id: 'architect',
    title: 'Enterprise & Integration Architects',
    roleDescription: 'Defines the system boundaries, Anti-Corruption Layer (ACL), probabilistic-to-deterministic routing governance, and contract standards.',
    iconName: 'Network',
    coreResponsibilities: [
      'Design Anti-Corruption Layer (ACL) between Guidewire PolicyCenter and AI microservices',
      'Establish Confidence Threshold Policy (Auto-Bind vs. PCF Underwriting Work Queue vs. Rejection)',
      'Specify Async vs. Sync interaction topologies (Non-blocking PCF UI vs. Background Batch vs. Message Queues)',
      'Define Auditability & Explainability standard for regulatory compliance (recording AI model version, prompt hash, confidence score)'
    ],
    offlineDeliverables: [
      'OpenAPI 3.0 Contract specifications for all 8 AI modules',
      'Anti-Corruption Layer (ACL) DTO mapping architecture',
      'Probabilistic-to-Deterministic State Machine diagram',
      'Guidewire Plugin Registry and Mock Plugin abstraction design',
      'Fallback & Disaster Recovery matrix when AI endpoints are unreachable'
    ],
    liveAccessRequirements: [
      'Validate PolicyCenter cluster performance under heavy document ingestion',
      'Test Guidewire Document Management System (DMS) plugin integration',
      'Review enterprise OAuth2 / mTLS security gateway handshakes'
    ],
    keyRisksAndMitigations: [
      {
        risk: 'AI service latency blocking PolicyCenter UI during interactive quote/bind',
        mitigation: 'Strictly decouple heavy AI processing (OCR, Validation) into asynchronous Message Destinations with PCF polling/refresh indicators.'
      },
      {
        risk: 'Uncontrolled model drift leading to silent underwriting rule violations',
        mitigation: 'Implement a mandatory Gosu Confidence Gate: any AI output with <90% confidence is redirected to Underwriter manual review queue.'
      },
      {
        risk: 'Data privacy leakage of Personally Identifiable Information (PII) to external AI models',
        mitigation: 'Architect client-side PII tokenization & redaction in the middleware prior to dispatching to LLM / OCR APIs.'
      }
    ],
    stepByStepGuide: [
      {
        phase: 'Phase 0 (Weeks 1-4)',
        action: 'Freeze OpenAPI 3.0 contracts and JSON schemas for all 8 modules',
        output: 'Version-controlled Swagger / JSON Schemas in Git repository',
        dependency: 'Business analyst field definitions'
      },
      {
        phase: 'Phase 1 (Weeks 5-8)',
        action: 'Design Gosu Plugin Interface architecture (`IDocumentAIService`) with toggleable mock and HTTP implementations',
        output: 'Architectural Blueprint & DTO Class Hierarchy',
        dependency: 'Schema sign-off'
      },
      {
        phase: 'Phase 2 (Weeks 9-12)',
        action: 'Supervise Sandbox Integration Spike on Guidewire Dev Instance',
        output: 'Spike report on PCF UI responsiveness and Plugin lifecycle',
        dependency: 'Guidewire Dev Environment Provisioning'
      },
      {
        phase: 'Phase 3 (Weeks 13-16)',
        action: 'Audit end-to-end security, transaction boundaries, and rollback behavior',
        output: 'Architecture Compliance & Security Audit Sign-off',
        dependency: 'Integrated Staging Environment'
      }
    ]
  },
  {
    id: 'developer',
    title: 'Guidewire (Gosu/PCF) & Integration Developers',
    roleDescription: 'Implements Gosu business logic, PCF user interfaces, plugin implementations, and data mapping using mock harnesses before live access.',
    iconName: 'Code',
    coreResponsibilities: [
      'Implement `MockDocumentPlugin` classes returning static/dynamic JSON responses for zero-access local dev',
      'Build PCF UI components (Document Classification Review popup, Underwriting Summary Card, Extraction Diff Viewer)',
      'Write deterministic Gosu business rules mapping AI DTOs to PolicyPeriod entities',
      'Implement REST client plugin leveraging Guidewire HTTP / Apache HttpClient utilities'
    ],
    offlineDeliverables: [
      'Gosu DTO classes mirroring OpenAPI schemas',
      'Complete `MockDocumentClassificationPlugin`, `MockOcrPlugin`, `MockDocGenPlugin` classes',
      'Pure Gosu unit tests validating mapping logic, null handling, and entity bundle manipulation',
      'PCF UI mocks using static mock data providers'
    ],
    liveAccessRequirements: [
      'Deploying plugins into Guidewire `plugin.xml` and verifying Studio build',
      'Validating Guidewire bundle commit transactions and DB lock performance',
      'Testing real-time document upload via Guidewire Document Management plugins'
    ],
    keyRisksAndMitigations: [
      {
        risk: 'Gosu developers blocked waiting for live AI backend or live Guidewire cloud instance',
        mitigation: 'Build against strict JSON schemas and run local mock server (Prism / WireMock) that returns pre-configured payload variants.'
      },
      {
        risk: 'Bundle concurrency conflicts when asynchronous AI callbacks update the same PolicyPeriod',
        mitigation: 'Implement optimistic locking checks and create an isolated staging entity (`AIDocumentStaging`) before merging into active PolicyPeriod.'
      }
    ],
    stepByStepGuide: [
      {
        phase: 'Phase 0 (Weeks 1-4)',
        action: 'Build offline Gosu DTOs and Mock Plugin implementations in isolated Java/Gosu project',
        output: 'Compiled Gosu package with 100% test coverage against mock payloads',
        dependency: 'OpenAPI Contracts'
      },
      {
        phase: 'Phase 1 (Weeks 5-8)',
        action: 'Build PCF screen widgets (Underwriter Review Queue, Confidence Badge components)',
        output: 'PCF XML definitions and Gosu Page Helper classes',
        dependency: 'Mock Gosu DTOs'
      },
      {
        phase: 'Phase 2 (Weeks 9-12)',
        action: 'Import Gosu classes into Guidewire Studio sandbox; switch plugin config from Mock to REST',
        output: 'Verified Guidewire plugin registration in `plugins.xml`',
        dependency: 'Guidewire Sandbox Access'
      },
      {
        phase: 'Phase 3 (Weeks 13-16)',
        action: 'Implement retry queues, dead-letter routing, and underwriter activity generation in Gosu',
        output: 'Production-ready Gosu business rules package',
        dependency: 'Backend AI API Integration'
      }
    ]
  },
  {
    id: 'qa',
    title: 'QA & Test Automation Engineers',
    roleDescription: 'Designs synthetic document datasets, contract tests, accuracy benchmarks, and edge case matrices without needing live Guidewire access.',
    iconName: 'CheckCircle2',
    coreResponsibilities: [
      'Assemble a 200+ file Synthetic Golden Dataset covering standard insurance forms and adversarial edge cases',
      'Implement Contract Testing (Pact / OpenAPI validation) between Guidewire DTOs and AI microservices',
      'Define AI Accuracy, Precision, Recall, and Hallucination benchmarks',
      'Automate deterministic Gosu rule boundary tests (e.g. testing exactly at 89.9% vs 90.0% confidence)'
    ],
    offlineDeliverables: [
      'Labeled Synthetic Document Repository (ACORD forms, Loss Runs, Invoices, Declarations)',
      'Contract Test Suites validating JSON schemas',
      'Automated Mock API server with 50+ test scenario presets (Success, Timeout, Corrupt PDF, Ambiguous Confidence, 500 Error)',
      'Gosu Rule Decision Matrix test cases'
    ],
    liveAccessRequirements: [
      'End-to-end regression testing across Guidewire Job lifecycles (Submission -> Quote -> Bind -> Issue)',
      'Performance / Load testing on Guidewire Document Ingestion Message Queue'
    ],
    keyRisksAndMitigations: [
      {
        risk: 'Non-deterministic AI outputs causing flaky automated test runs',
        mitigation: 'Separate test stages: Test Gosu deterministically using frozen mock payloads; test AI models separately in an isolated statistical evaluation pipeline.'
      },
      {
        risk: 'Lack of realistic insurance document samples due to compliance/HIPAA/PII regulations',
        mitigation: 'Use synthetic insurance document generation tools to produce realistic, legally compliant synthetic policy documents.'
      }
    ],
    stepByStepGuide: [
      {
        phase: 'Phase 0 (Weeks 1-4)',
        action: 'Build Synthetic Golden Dataset and Mock API scenario catalog',
        output: 'Synthetic Test Document Suite & Scenario Runner',
        dependency: 'Document Typelist definition'
      },
      {
        phase: 'Phase 1 (Weeks 5-8)',
        action: 'Execute Schema Contract tests and Mock API fuzzing',
        output: 'Automated Contract Test Pipeline (Pact / Postman)',
        dependency: 'OpenAPI Contracts'
      },
      {
        phase: 'Phase 2 (Weeks 9-12)',
        action: 'Perform Guidewire Sandbox smoke tests and PCF widget validation',
        output: 'Sandbox Integration Test Report',
        dependency: 'Guidewire Sandbox Access'
      },
      {
        phase: 'Phase 3 (Weeks 13-16)',
        action: 'Execute full E2E regression across all 8 modules and verify Underwriter human-in-the-loop workflows',
        output: 'Comprehensive QA Release Sign-Off Matrix',
        dependency: 'Full-Stack Staging Environment'
      }
    ]
  },
  {
    id: 'lead',
    title: 'AI & Middleware Engineers',
    roleDescription: 'Builds, tunes, and containerizes the 8 AI services independently using synthetic inputs and standard REST interfaces.',
    iconName: 'Cpu',
    coreResponsibilities: [
      'Develop the 8 standalone AI microservices (Classification, OCR, DocGen, etc.) strictly against OpenAPI contracts',
      'Optimize model prompts, few-shot examples, and fine-tuning pipelines using synthetic insurance datasets',
      'Implement client-side PII sanitization and telemetry logging',
      'Package services into containerized Docker images ready for cloud deployment'
    ],
    offlineDeliverables: [
      'Standalone microservice repositories (FastAPI / Node / Express)',
      'Model evaluation benchmarks with accuracy metrics on golden dataset',
      'Docker Compose local development environment for cross-team use'
    ],
    liveAccessRequirements: [
      'Connecting to enterprise VPC / IAM credentials',
      'Validating real document throughput and GPU inference scaling under live load'
    ],
    keyRisksAndMitigations: [
      {
        risk: 'Building features that don\'t match Guidewire data model expectations',
        mitigation: 'Anchor every input and output to the pre-frozen OpenAPI schema; never change schemas without cross-discipline RFC approval.'
      }
    ],
    stepByStepGuide: [
      {
        phase: 'Phase 0 (Weeks 1-4)',
        action: 'Containerize mock servers and stand up basic model inference prototypes',
        output: 'Dockerized Microservices with OpenAPI specs',
        dependency: 'Schema definition'
      },
      {
        phase: 'Phase 1 (Weeks 5-8)',
        action: 'Tune prompt pipelines and OCR extraction accuracy on synthetic insurance data',
        output: 'High-accuracy model endpoints meeting >92% benchmark',
        dependency: 'Golden Dataset from QA'
      },
      {
        phase: 'Phase 2 (Weeks 9-12)',
        action: 'Deploy AI microservices to shared Dev Cloud VPC; configure mTLS & API Gateway',
        output: 'Live Dev Endpoints for Guidewire Sandbox',
        dependency: 'Cloud Environment Provisioning'
      },
      {
        phase: 'Phase 3 (Weeks 13-16)',
        action: 'Tune latency and implement token caching for summarization and search',
        output: 'Production-ready AI Service Clusters',
        dependency: 'Integrated Staging Environment'
      }
    ]
  }
];
