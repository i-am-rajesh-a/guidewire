import { AIModule } from '../types';

export const AI_MODULES: AIModule[] = [
  {
    id: 'classification',
    name: '1. Document Classification',
    category: 'Ingestion & Processing',
    shortDesc: 'Classifies inbound unstructured files into PolicyCenter document taxonomies.',
    description: 'Analyzes multi-page inbound PDF/TIFF/scans from broker portals, email, or bulk uploads to categorize documents into PolicyCenter typelists (e.g., Loss Run, ACORD 125, Driver License, Building Inspection, Signed Dec Sheet).',
    probabilisticAspect: 'Determines document type classification with probability confidence (e.g., 94.2% ACORD 130 Worker Comp application).',
    deterministicAspect: 'Gosu typelist mapping, document metadata creation, security permission assignment (DocTypePermissions), and workflow branching.',
    isolationScore: 90,
    requiresLiveGuidewireFor: [
      'Validating against customized Typelist xml in target PolicyCenter build',
      'PCF UI upload drag-and-drop event listener latency check'
    ],
    mockableOffline: [
      'Document classification API contract (OpenAPI 3.0)',
      'Synthetic PDF dataset of standard insurance forms',
      'Gosu MockPlugin returning simulated JSON classifications',
      'Deterministic rule mapping table from AI label to PC DocumentType enum'
    ],
    guidewireIntegrationPoint: {
      type: 'Gosu Plugin',
      targetClass: 'gw.plugin.document.IDocumentClassificationPlugin',
      description: 'Invoked during Document creation lifecycle or via inbound Document Ingestion Message Destination.'
    },
    samplePayload: {
      request: {
        documentPublicId: "doc:90214",
        fileName: "Loss_History_2023_2025.pdf",
        mimeType: "application/pdf",
        fileContentBase64: "<BASE64_ENCODED_SAMPLE>",
        context: {
          policyNumber: "PC-9844210",
          jobType: "Submission",
          lineOfBusiness: "CommercialProperty"
        }
      },
      response: {
        classifiedType: "LossRunReport",
        confidence: 0.962,
        secondaryProbabilities: [
          { type: "PriorCarrierDecSheet", confidence: 0.024 },
          { type: "UnderwritingInspection", confidence: 0.014 }
        ],
        pageCount: 3,
        detectedCarrier: "Travelers Insurance",
        metadata: {
          containsSignature: false,
          taxYear: "2024",
          isFinancialStatement: false
        }
      }
    },
    gosuStubSnippet: `package custom.plugin.document.ai

uses gw.plugin.document.IDocumentClassificationPlugin
uses custom.dto.ai.DocumentClassifyResponseDTO

class MockDocumentClassificationPlugin implements IDocumentClassificationPlugin {
  
  override function classifyDocument(docBytes : byte[], fileName : String) : DocumentClassifyResponseDTO {
    // Zero-access offline stub: Deterministic regex/filename matching or mock provider
    var resp = new DocumentClassifyResponseDTO()
    if (fileName.containsIgnoreCase("loss") or fileName.containsIgnoreCase("lossrun")) {
      resp.ClassifiedType = DocumentType.TC_LOSSRUNREPORT
      resp.Confidence = 0.96
    } else if (fileName.containsIgnoreCase("acord") or fileName.containsIgnoreCase("125")) {
      resp.ClassifiedType = DocumentType.TC_ACORDAPPLICATION
      resp.Confidence = 0.98
    } else {
      resp.ClassifiedType = DocumentType.TC_OTHER
      resp.Confidence = 0.55
    }
    return resp
  }
}`,
    contractSchema: `{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "DocumentClassificationResponse",
  "type": "object",
  "required": ["classifiedType", "confidence"],
  "properties": {
    "classifiedType": { "type": "string", "enum": ["ACORD125", "LossRunReport", "InspectionReport", "CertificateOfInsurance", "EndorsementRequest", "DriverRecord", "Other"] },
    "confidence": { "type": "number", "minimum": 0.0, "maximum": 1.0 },
    "metadata": { "type": "object" }
  }
}`,
    deRiskingStrategy: [
      'Freeze the DocumentType Typelist mapping matrix on Day 1 using standard Guidewire base taxonomies.',
      'Construct a 50-file synthetic golden test set with labeled edge cases (e.g. mixed ACORD + Loss Runs).',
      'Create a pluggable Gosu interface where MockPlugin and RestHttpPlugin share the exact same DTO.'
    ],
    confidenceThresholds: {
      autoAccept: 0.90,
      underwriterReview: 0.70,
      hardReject: 0.70
    },
    qaTestFocus: [
      'Multi-page PDF splitting accuracy',
      'Low resolution / skewed scan handling',
      'Behavior when confidence falls into ambiguous window (0.70 - 0.90)'
    ]
  },
  {
    id: 'ocr-extraction',
    name: '2. Intelligent OCR & Extraction',
    category: 'Ingestion & Processing',
    shortDesc: 'Extracts structured entity values (Loss History, VINs, Addresses, Limits) from raw files.',
    description: 'Parses tabular and field data from unstructured or semi-structured documents, converting them into structured Gosu entity DTOs ready for population into PolicyPeriod entities (PolicyLocations, Coverages, Vehicles, Losses).',
    probabilisticAspect: 'Entity recognition, table boundary detection, and OCR character transcription with field-level confidence scores.',
    deterministicAspect: 'Type casting, ISO date parsing, currency formatting, Guidewire Entity schema validation, and database constraint checks.',
    isolationScore: 85,
    requiresLiveGuidewireFor: [
      'Committing extracted entities into the PolicyCenter active Bundle (`bundle.add(new PolicyLocation())`)',
      'Complex custom Gosu field validation rules on specific line of business models'
    ],
    mockableOffline: [
      'JSON Extraction schema for all 5 major ACORD and Loss forms',
      'Field-level confidence mapping DTOs',
      'Synthetic JSON fixture files for unit testing Gosu mapping rules',
      'Isolated Python / Node OCR microservice mock harness'
    ],
    guidewireIntegrationPoint: {
      type: 'Event Fired Rule',
      targetClass: 'gw.rules.document.DocumentCreatedEvent',
      description: 'Triggers asynchronous extraction worker upon document upload; writes payload into PolicyPeriod staging entity.'
    },
    samplePayload: {
      request: {
        documentPublicId: "doc:90214",
        extractSchema: "CommercialAuto_FleetSchedule",
        expectedFields: ["vin", "year", "make", "model", "statedAmount", "territoryCode"]
      },
      response: {
        documentId: "doc:90214",
        overallConfidence: 0.94,
        extractedEntities: [
          {
            entityType: "VehicleSchedule",
            fields: {
              vin: { value: "1FTFW1ED4NFB10291", confidence: 0.99 },
              year: { value: "2022", confidence: 0.98 },
              make: { value: "Ford", confidence: 0.99 },
              model: { value: "F-150 SuperCrew", confidence: 0.95 },
              statedAmount: { value: "48500.00", confidence: 0.91 }
            }
          }
        ],
        rawTextLength: 4210
      }
    },
    gosuStubSnippet: `package custom.plugin.document.ai

uses custom.dto.ai.OcrExtractionResponseDTO
uses entity.PolicyPeriod
uses entity.Vehicle

class OcrToEntityMapperService {
  
  static function populateVehiclesFromAI(period : PolicyPeriod, ocrData : OcrExtractionResponseDTO) {
    for (item in ocrData.ExtractedEntities) {
      // Deterministic Gosu logic checks field-level confidence
      if (item.Fields["vin"].Confidence > 0.90) {
        var vehicle = new Vehicle(period.Bundle)
        vehicle.Vin = item.Fields["vin"].Value
        vehicle.Make = item.Fields["make"].Value
        vehicle.Year = Integer.parseInt(item.Fields["year"].Value)
        period.BusinessAutoLine.addVehicle(vehicle)
      } else {
        // Route to underwriter review activity
        createUnderwriterCorrectionActivity(period, "Low confidence VIN extraction: " + item.Fields["vin"].Value)
      }
    }
  }
}`,
    contractSchema: `{
  "type": "object",
  "required": ["documentId", "overallConfidence", "extractedEntities"],
  "properties": {
    "documentId": { "type": "string" },
    "overallConfidence": { "type": "number" },
    "extractedEntities": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "entityType": { "type": "string" },
          "fields": {
            "type": "object",
            "additionalProperties": {
              "type": "object",
              "properties": {
                "value": { "type": "string" },
                "confidence": { "type": "number" }
              }
            }
          }
        }
      }
    }
  }
}`,
    deRiskingStrategy: [
      'Define strict JSON schemas for top 3 high-volume insurance forms (ACORD 125, ACORD 130, Carrier Loss Runs).',
      'Create pure TypeScript/Gosu unit test fixtures verifying that nulls, bad formats, and low confidence numbers trigger safe fallbacks.',
      'Implement an Outbox table in local DB or Mock server to test asynchronous polling without live message queues.'
    ],
    confidenceThresholds: {
      autoAccept: 0.92,
      underwriterReview: 0.75,
      hardReject: 0.75
    },
    qaTestFocus: [
      'Testing messy OCR outputs: commas in numeric strings, o/0 substitution in VINs, truncated table rows',
      'Verifying bundle rollback safety if validation fails halfway'
    ]
  },
  {
    id: 'validation',
    name: '3. Business Rule & Sanity Validation',
    category: 'Ingestion & Processing',
    shortDesc: 'Reconciles extracted data against PolicyCenter underwriting guidelines and regulatory limits.',
    description: 'Cross-checks extracted document data against existing PolicyPeriod history, broker licenses, coverage limits, and state regulations to detect discrepancies or suspicious underwriting signals.',
    probabilisticAspect: 'Semantic anomaly detection (e.g. recognizing that building construction type in report contradicts prior application description).',
    deterministicAspect: 'Gosu Underwriting Rules Engine (UWRule), hard coverage limit arithmetic, and mandatory field assertions.',
    isolationScore: 80,
    requiresLiveGuidewireFor: [
      'Querying historical PolicyCenter DB records across past renewal terms',
      'Triggering native Guidewire Underwriting Issue (UWIssue) evaluation blocks'
    ],
    mockableOffline: [
      'Validation Rule Definition Matrix (Rule ID, Severity, Description, Gosu Condition)',
      'Mock PolicyPeriod JSON state tree for offline Gosu unit test executions',
      'AI Discrepancy Detection schema'
    ],
    guidewireIntegrationPoint: {
      type: 'Gosu Plugin',
      targetClass: 'gw.job.uw.IUnderwritingRuleEvaluationPlugin',
      description: 'Called during Quote and Bind job actions before policy lock.'
    },
    samplePayload: {
      request: {
        policyNumber: "PC-9844210",
        extractedData: {
          declaredTotalPayroll: 1250000,
          employeeCount: 45,
          classCode: "5183 - Plumbing"
        },
        policyHistory: {
          priorYearPayroll: 450000,
          priorYearEmployees: 12
        }
      },
      response: {
        hasAnomalies: true,
        validationScore: 0.68,
        discrepancies: [
          {
            code: "PAYROLL_GROWTH_SURGE",
            severity: "HIGH",
            message: "Declared payroll increased by 177% year-over-year without corresponding endorsement.",
            recommendation: "Issue Underwriting Referral for Payroll Audit verification"
          }
        ]
      }
    },
    gosuStubSnippet: `package custom.rules.uw

uses custom.dto.ai.ValidationResultDTO
uses entity.PolicyPeriod
uses entity.UWIssue

class AIUnderwritingSanityEvaluator {
  
  static function evaluate(period : PolicyPeriod, aiValidation : ValidationResultDTO) {
    if (aiValidation.HasAnomalies) {
      for (disc in aiValidation.Discrepancies) {
        if (disc.Severity == "HIGH") {
          // Deterministic Gosu generates Guidewire Underwriting Issue
          var issue = period.createUWIssue(
            UWIssueType.TC_DOCUMENTDISCREPANCY,
            "AI Validation Alert: " + disc.Message
          )
          issue.ApprovalValue = "Requires Underwriter Review"
        }
      }
    }
  }
}`,
    contractSchema: `{
  "type": "object",
  "required": ["hasAnomalies", "validationScore", "discrepancies"],
  "properties": {
    "hasAnomalies": { "type": "boolean" },
    "validationScore": { "type": "number" },
    "discrepancies": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "code": { "type": "string" },
          "severity": { "type": "string", "enum": ["LOW", "MEDIUM", "HIGH", "BLOCKER"] },
          "message": { "type": "string" },
          "recommendation": { "type": "string" }
        }
      }
    }
  }
}`,
    deRiskingStrategy: [
      'Document all UWIssue types and severity rules in an isolated spreadsheet/JSON mapping before touch PolicyCenter.',
      'Run semantic comparison tests against synthetic paired scenarios (Normal renewals vs anomalous spikes).'
    ],
    confidenceThresholds: {
      autoAccept: 0.95,
      underwriterReview: 0.80,
      hardReject: 0.80
    },
    qaTestFocus: [
      'False-positive rate on high-growth commercial accounts',
      'Ensuring High/Blocker issues halt Quote/Bind buttons in PCF'
    ]
  },
  {
    id: 'doc-generation',
    name: '4. Dynamic Document Generation',
    category: 'Generation & Issuance',
    shortDesc: 'Generates customized policy schedules, quote proposals, and tailored endorsements.',
    description: 'Merges PolicyPeriod XML/JSON payload data with AI-enhanced natural language clauses (e.g. customized manuscript endorsements, tailored exclusions, schedule summaries) into PDF/Word packages.',
    probabilisticAspect: 'Drafting tailored clause wording based on underwriter intent or specialized risk notes.',
    deterministicAspect: 'Strict template variable substitution, statutory watermark insertion, Guidewire Document entity registration, and Document Content Storage plugin upload.',
    isolationScore: 85,
    requiresLiveGuidewireFor: [
      'Binding into enterprise Document Management System (DMS) via Guidewire `IDocumentContentSource`',
      'Retrieving exact PolicyCenter XML Form Definition schemas'
    ],
    mockableOffline: [
      'HTML/Handlebars/PDF generation engine with sample PolicyPeriod JSON data',
      'Gosu MockDocumentContentSource saving files to local disk or memory stream',
      'Statutory clause library templates with strict variable tokens'
    ],
    guidewireIntegrationPoint: {
      type: 'Gosu Plugin',
      targetClass: 'gw.plugin.document.IDocumentProductionPlugin',
      description: 'Triggered when underwriter clicks "Generate Proposal" or at policy issuance event.'
    },
    samplePayload: {
      request: {
        templateId: "COMM_PROPERTY_PROPOSAL_V2",
        policyNumber: "PC-9844210",
        effectiveDate: "2025-01-01",
        insuredName: "Apex Logistics Global LLC",
        coverages: [
          { name: "Building & Personal Property", limit: 2500000, deductible: 5000 },
          { name: "Business Income / Extra Expense", limit: 750000, deductible: 72 }
        ],
        customEndorsementClause: "Exclude windstorm damage for detached coastal storage warehouse."
      },
      response: {
        generationStatus: "SUCCESS",
        generatedFileName: "Proposal_PC9844210_ApexLogistics.pdf",
        fileSizeBytes: 245100,
        pdfDownloadUrl: "https://mock-doc-service.internal/docs/gen_7719.pdf",
        generationTimeMs: 420
      }
    },
    gosuStubSnippet: `package custom.plugin.document.ai

uses gw.plugin.document.IDocumentProductionPlugin
uses entity.Document
uses entity.PolicyPeriod

class MockDocumentProductionPlugin implements IDocumentProductionPlugin {
  
  override function produceDocument(template : String, period : PolicyPeriod, doc : Document) : byte[] {
    // Offline harness: returns pre-rendered valid PDF bytes with dynamic metadata overlay
    var samplePdf = MockPdfStorage.getTemplateBytes(template)
    doc.Name = "Generated_" + period.PolicyNumber + "_" + template + ".pdf"
    doc.Status = DocumentStatusType.TC_FINAL
    return samplePdf
  }
}`,
    contractSchema: `{
  "type": "object",
  "required": ["generationStatus", "generatedFileName"],
  "properties": {
    "generationStatus": { "type": "string", "enum": ["SUCCESS", "FAILED", "PENDING_APPROVAL"] },
    "generatedFileName": { "type": "string" },
    "fileSizeBytes": { "type": "integer" },
    "pdfDownloadUrl": { "type": "string" }
  }
}`,
    deRiskingStrategy: [
      'Implement standardized headless HTML-to-PDF rendering templates before integrating with Gosu.',
      'Ensure standard Guidewire Document entity fields (Name, DocType, Author, SecurityType) are populated identically in mock and live modes.'
    ],
    confidenceThresholds: {
      autoAccept: 0.98,
      underwriterReview: 0.85,
      hardReject: 0.85
    },
    qaTestFocus: [
      'Visual regression testing on PDF layout and margins',
      'Variable replacement sanity (ensuring no unrendered {{tags}} remain in output)'
    ]
  },
  {
    id: 'certificate-gen',
    name: '5. Certificate of Insurance (COI) Generation',
    category: 'Generation & Issuance',
    shortDesc: 'Automates ACORD 25 / ACORD 28 certificate drafting with holder-specific verbiage.',
    description: 'Generates real-time, compliance-checked Certificates of Insurance for policyholders and additional insureds by pulling active coverage limits directly from PolicyPeriod.',
    probabilisticAspect: 'Interpreting certificate holder requirements, lease agreement clauses, or contract addendum language.',
    deterministicAspect: 'Direct binding to PolicyPeriod active coverage limits, statutory ACORD 25 box checking, and automatic policy activity logging.',
    isolationScore: 90,
    requiresLiveGuidewireFor: [
      'Verification of active policy status (In-force, Not cancelled, Premium current)',
      'Saving Certificate Holder Contact entity into PolicyCenter AddressBook'
    ],
    mockableOffline: [
      'ACORD 25 standard PDF form field mapping engine',
      'Contract language parser matching clauses to standard additional insured endorsements (e.g. CG 20 10 / CG 20 37)',
      'Mock PolicyCenter Account & Policy snapshot generator'
    ],
    guidewireIntegrationPoint: {
      type: 'PCF Screen Action',
      targetClass: 'pcf.CertificateOfInsuranceWizard',
      description: 'Modal wizard in PolicyCenter Account / Policy view allowing instant preview and distribution.'
    },
    samplePayload: {
      request: {
        policyNumber: "PC-9844210",
        certificateHolder: {
          name: "Metropolitan Port Authority",
          address: "100 Harbor Way, Suite 400, Seattle, WA 98104"
        },
        specialProvisionsRequest: "Certificate holder is named as additional insured with waiver of subrogation on General Liability."
      },
      response: {
        coiStatus: "APPROVED",
        acordForm: "ACORD 25 (2016/03)",
        includedCoverages: [
          { type: "GeneralLiability", eachOccurrence: 1000000, generalAggregate: 2000000 },
          { type: "AutomobileLiability", combinedSingleLimit: 1000000 },
          { type: "WorkersCompensation", statLimits: true, eachAccident: 500000 }
        ],
        endorsementsApplied: ["CG 20 10", "CG 24 04"],
        pdfPreviewUrl: "https://mock-doc-service.internal/coi/cert_9811.pdf"
      }
    },
    gosuStubSnippet: `package custom.service.coi

uses custom.dto.ai.CoiRequestDTO
uses custom.dto.ai.CoiResponseDTO
uses entity.PolicyPeriod

class CertificateGenerationOrchestrator {
  
  static function issueCertificate(period : PolicyPeriod, req : CoiRequestDTO) : CoiResponseDTO {
    // Deterministic check: Policy must be in-force
    if (period.Status != PolicyPeriodStatus.TC_BOUND) {
      throw new java.lang.IllegalStateException("Cannot issue COI for non-bound policy status: " + period.Status)
    }
    
    // Call AI COI Service to generate formatted ACORD PDF
    var plugin = gw.plugin.Plugins.get(ICoiGenerationPlugin)
    return plugin.generateCertificate(period, req)
  }
}`,
    contractSchema: `{
  "type": "object",
  "required": ["coiStatus", "acordForm", "includedCoverages"],
  "properties": {
    "coiStatus": { "type": "string", "enum": ["APPROVED", "REQUIRES_UW_OVERRIDE", "REJECTED"] },
    "acordForm": { "type": "string" },
    "endorsementsApplied": { "type": "array", "items": { "type": "string" } }
  }
}`,
    deRiskingStrategy: [
      'Acquire standard ACORD 25 fillable PDF field dictionary (all 80+ standard field names).',
      'Test endorsement matching rules against 30 common commercial lease contract scenarios.'
    ],
    confidenceThresholds: {
      autoAccept: 0.96,
      underwriterReview: 0.85,
      hardReject: 0.85
    },
    qaTestFocus: [
      'Ensuring limits on COI strictly match PolicyPeriod and never exceed policy caps',
      'Cancellation notice clause validation'
    ]
  },
  {
    id: 'quality-checking',
    name: '6. Quality & Compliance Checking',
    category: 'Quality & Intelligence',
    shortDesc: 'Automated pre-issuance audit of policy packets, signatures, and mandatory state notices.',
    description: 'Scans full outgoing policy packets prior to email/mail distribution to verify signature presence, correct state disclosure forms (e.g. California Notice of Privacy), accurate premium numbers, and zero typographical corruption.',
    probabilisticAspect: 'Visual signature verification, stamp detection, and compliance clause completeness check.',
    deterministicAspect: 'Page count validation, mandatory document bundle checklist, and blocking Policy Issuance workflow step if check fails.',
    isolationScore: 90,
    requiresLiveGuidewireFor: [
      'Integrating with Guidewire Policy Issuance Workflow step (`JobProcess.issueJob()`)'
    ],
    mockableOffline: [
      'Pre-issuance validation rule suite in JSON schema',
      'Synthetic policy packet PDF bundle test suite with intentional faults (missing signature, omitted form)',
      'Independent QA harness measuring detection accuracy'
    ],
    guidewireIntegrationPoint: {
      type: 'Batch Process',
      targetClass: 'gw.processes.PreIssuanceQualityAuditBatch',
      description: 'Scheduled batch job or pre-issuance synchronous rule in Guidewire workflow.'
    },
    samplePayload: {
      request: {
        policyNumber: "PC-9844210",
        state: "CA",
        lineOfBusiness: "CommercialProperty",
        documentIds: ["doc:90214", "doc:90215", "doc:90216"]
      },
      response: {
        auditPass: false,
        complianceScore: 0.74,
        defectsDetected: [
          {
            defectType: "MISSING_MANDATORY_FORM",
            formCode: "CA_PRIVACY_DISCLOSURE_2024",
            severity: "BLOCKING",
            details: "Required state disclosure form missing from final issuance packet."
          },
          {
            defectType: "UNEXECUTED_SIGNATURE_FIELD",
            formCode: "ACORD_TRIA_ELECTION",
            severity: "BLOCKING",
            details: "Terrorism Risk Insurance Act acceptance signature line is blank."
          }
        ]
      }
    },
    gosuStubSnippet: `package custom.workflow.audit

uses custom.dto.ai.QualityAuditResponseDTO
uses entity.PolicyPeriod

class PreIssuanceAuditGuard {
  
  static function verifyPacketBeforeIssuance(period : PolicyPeriod) : boolean {
    var auditService = gw.plugin.Plugins.get(IQualityAuditPlugin)
    var result = auditService.auditPolicyDocuments(period)
    
    if (not result.AuditPass) {
      // Deterministic Gosu halts the PolicyCenter issuance workflow
      period.Job.createCustomActivity(
        ActivityPattern.TC_GENERAL_REMINDER,
        "Quality Audit Failed: " + result.DefectsDetected.map(\\d -> d.Details).join("; ")
      )
      return false
    }
    return true
  }
}`,
    contractSchema: `{
  "type": "object",
  "required": ["auditPass", "complianceScore", "defectsDetected"],
  "properties": {
    "auditPass": { "type": "boolean" },
    "complianceScore": { "type": "number" },
    "defectsDetected": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "defectType": { "type": "string" },
          "formCode": { "type": "string" },
          "severity": { "type": "string", "enum": ["WARNING", "BLOCKING"] },
          "details": { "type": "string" }
        }
      }
    }
  }
}`,
    deRiskingStrategy: [
      'Create a matrix of mandatory forms by State and Line of Business.',
      'Test AI packet audit standalone on 100 sample pre-compiled policy packets.'
    ],
    confidenceThresholds: {
      autoAccept: 0.95,
      underwriterReview: 0.85,
      hardReject: 0.85
    },
    qaTestFocus: [
      'Zero false negatives on missing mandatory state forms',
      'Electronic signature coordinate verification'
    ]
  },
  {
    id: 'summarization',
    name: '7. Underwriting Policy Summarization',
    category: 'Quality & Intelligence',
    shortDesc: 'Generates concise underwriting briefs, loss histories, and risk narratives for underwriters.',
    description: 'Synthesizes 50+ pages of loss runs, inspection reports, financial statements, and prior broker notes into an actionable 1-page executive summary displayed directly inside the PolicyCenter PCF Policy Summary screen.',
    probabilisticAspect: 'Context synthesis, key risk highlight extraction, and narrative coherence.',
    deterministicAspect: 'Total incurred loss arithmetic, 5-year loss ratio calculations, and PCF widget rendering.',
    isolationScore: 95,
    requiresLiveGuidewireFor: [
      'Rendering inside custom PCF Card component in PolicyFile.pcf or JobWizard.pcf'
    ],
    mockableOffline: [
      'Complete OpenAPI contract for summarization service',
      'Prompt engineering & few-shot examples for underwriting synthesis',
      'Gosu PCF data binder class with mock JSON response parser'
    ],
    guidewireIntegrationPoint: {
      type: 'PCF Screen Action',
      targetClass: 'pcf.UnderwritingSummaryLV',
      description: 'Embedded widget in PolicyCenter Submission, Renewal, and Policy File overview screens.'
    },
    samplePayload: {
      request: {
        policyNumber: "PC-9844210",
        documentIds: ["doc:901", "doc:902", "doc:903"],
        focusAreas: ["LossHistory", "BuildingRoofCondition", "MajorOperations"]
      },
      response: {
        summaryText: "Apex Logistics is a 12-year-old commercial transport operator. 3-year loss history shows 2 minor cargo claims totaling $14,200 (both closed). Latest 2024 inspection confirms roof replacement in 2021 with modern sprinkler systems.",
        keyRiskIndicators: [
          { factor: "Loss Ratio", value: "8.4%", riskLevel: "LOW" },
          { factor: "Building Construction", value: "Modified Fire Resistive (ISO 4)", riskLevel: "LOW" },
          { factor: "Fleet Telematics", value: "Installed on 100% of power units", riskLevel: "POSITIVE" }
        ],
        underwritingRecommendation: "PROCEED_TO_QUOTE"
      }
    },
    gosuStubSnippet: `package custom.pcf.helper

uses custom.dto.ai.UnderwritingSummaryDTO

class UnderwritingSummaryViewHelper {
  
  static function getSummaryForPeriod(periodNumber : String) : UnderwritingSummaryDTO {
    var plugin = gw.plugin.Plugins.get(IUnderwritingSummaryPlugin)
    // Works 100% offline via mock plugin returning structured DTO
    return plugin.fetchSummary(periodNumber)
  }
}`,
    contractSchema: `{
  "type": "object",
  "required": ["summaryText", "keyRiskIndicators", "underwritingRecommendation"],
  "properties": {
    "summaryText": { "type": "string" },
    "keyRiskIndicators": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "factor": { "type": "string" },
          "value": { "type": "string" },
          "riskLevel": { "type": "string", "enum": ["LOW", "MEDIUM", "HIGH", "POSITIVE"] }
        }
      }
    },
    "underwritingRecommendation": { "type": "string" }
  }
}`,
    deRiskingStrategy: [
      'Build and refine prompt evaluation suite using ground-truth summaries written by human senior underwriters.',
      'Define standard JSON schema so PCF developer can construct the UI widget without waiting for backend AI service.'
    ],
    confidenceThresholds: {
      autoAccept: 0.90,
      underwriterReview: 0.75,
      hardReject: 0.75
    },
    qaTestFocus: [
      'Hallucination prevention in loss dollar amounts',
      'Latency benchmarking (must return in <2.0s for PCF page load)'
    ]
  },
  {
    id: 'nl-search',
    name: '8. Natural Language Policy Search',
    category: 'Quality & Intelligence',
    shortDesc: 'Semantic search across all policy files, endorsements, and document contents.',
    description: 'Enables underwriters, claim adjusters, and customer service reps to ask questions in plain English (e.g. "Find all commercial auto policies in Florida with cyber endorsement") and retrieve exact policy passages.',
    probabilisticAspect: 'Semantic vector similarity, query intent parsing, and natural language answer generation.',
    deterministicAspect: 'Guidewire PolicyCenter entity filtering, user authorization & role-based document access control (RBAC).',
    isolationScore: 90,
    requiresLiveGuidewireFor: [
      'Enforcing Guidewire User/Group security permissions on search results',
      'Integration into Guidewire Global Search PCF bar'
    ],
    mockableOffline: [
      'Vector search API contract and RAG index builder',
      'Synthetic policy corpus indexed in local Vector DB (e.g. Chroma/Faiss)',
      'Gosu Search Plugin wrapper returning mock results'
    ],
    guidewireIntegrationPoint: {
      type: 'Edge API',
      targetClass: 'gw.api.search.INaturalLanguageSearchPlugin',
      description: 'Exposed via Guidewire Edge / Cloud API or custom PCF search screen.'
    },
    samplePayload: {
      request: {
        query: "Which property policies have windstorm deductible higher than $25,000 in coastal counties?",
        requestingUser: "jdoe_underwriter",
        topK: 5
      },
      response: {
        queryIntent: "SEARCH_HIGH_WINDSTORM_DEDUCTIBLE",
        resultsCount: 2,
        matches: [
          {
            policyNumber: "PC-9844210",
            insuredName: "Apex Logistics Global LLC",
            relevanceScore: 0.94,
            matchingSnippet: "Form CP 03 20: Windstorm or Hail Percentage Deductible applies at 5% ($50,000 minimum) for Location 1 (Miami-Dade).",
            documentName: "Property_Coverage_Endorsements.pdf",
            pageNumber: 4
          }
        ]
      }
    },
    gosuStubSnippet: `package custom.search.ai

uses custom.dto.ai.NLSearchRequestDTO
uses custom.dto.ai.NLSearchResponseDTO

class MockNaturalLanguageSearchPlugin implements INaturalLanguageSearchPlugin {
  
  override function executeSearch(req : NLSearchRequestDTO) : NLSearchResponseDTO {
    // Offline harness returns simulated semantic matches
    var resp = new NLSearchResponseDTO()
    resp.ResultsCount = 1
    resp.Matches = {
      new NLSearchResultItem() {
        :PolicyNumber = "PC-9844210",
        :InsuredName = "Apex Logistics Global LLC",
        :RelevanceScore = 0.94,
        :MatchingSnippet = "Form CP 03 20: Windstorm Deductible 5% ($50,000)"
      }
    }
    return resp
  }
}`,
    contractSchema: `{
  "type": "object",
  "required": ["queryIntent", "resultsCount", "matches"],
  "properties": {
    "queryIntent": { "type": "string" },
    "resultsCount": { "type": "integer" },
    "matches": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "policyNumber": { "type": "string" },
          "insuredName": { "type": "string" },
          "relevanceScore": { "type": "number" },
          "matchingSnippet": { "type": "string" },
          "documentName": { "type": "string" }
        }
      }
    }
  }
}`,
    deRiskingStrategy: [
      'Build synthetic chunking and vector index pipeline on sample Guidewire standard policy PDFs.',
      'Define strict RBAC filter rules in the API request so sensitive underwriting notes are never leaked across brokers.'
    ],
    confidenceThresholds: {
      autoAccept: 0.90,
      underwriterReview: 0.70,
      hardReject: 0.70
    },
    qaTestFocus: [
      'Semantic accuracy vs keyword search baseline',
      'Access control test: verifying broker role cannot see internal underwriting memos'
    ]
  }
];
