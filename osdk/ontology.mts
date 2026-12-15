import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3117 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOreSample = defineObject({
  apiName: "OreSample",
  displayName: "Ore Sample",
  pluralDisplayName: "Ore Samples",
  description: "A physical ore or metal sample collected during field operations for laboratory testing and assay.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sampleCode: str(),
    collectionTimestamp: ts(),
    siteId: str(),
    materialType: str(),
    weightGrams: dbl(),
    isSealed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssayResult = defineObject({
  apiName: "AssayResult",
  displayName: "Assay Result",
  pluralDisplayName: "Assay Results",
  description: "Laboratory test result derived from an ore sample, recording measured concentrations and analytical methods.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assayMethod: str(),
    concentrationPpm: dbl(),
    targetElement: str(),
    analysisTimestamp: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionRecord = defineObject({
  apiName: "InspectionRecord",
  displayName: "Inspection Record",
  pluralDisplayName: "Inspection Records",
  description: "A logged inspection event at a mining or metallurgical site, capturing compliance and safety observations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionType: str(),
    inspectionTimestamp: ts(),
    siteId: str(),
    findingsCount: int(),
    hasCriticalFinding: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSiteVisit = defineObject({
  apiName: "SiteVisit",
  displayName: "Site Visit",
  pluralDisplayName: "Site Visits",
  description: "A scheduled or completed visit to a mining or metallurgical site by a technician for data collection or inspection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    visitPurpose: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    technicianId: str(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged safety concern raised during field operations, requiring human escalation per governance rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernCategory: str(),
    severityLevel: int(),
    reportedTimestamp: ts(),
    isEscalated: bool(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldOperation = defineObject({
  apiName: "FieldOperation",
  displayName: "Field Operation",
  pluralDisplayName: "Field Operations",
  description: "A single field operation request that orchestrates the full graph run from intake through commit or escalation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    initiatedTimestamp: ts(),
    currentPhase: str(),
    isApproved: bool(),
    technicianId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSampleYieldsAssay = defineLink({
  apiName: "sampleYieldsAssay",
  one: {
    object: objOreSample,
    metadata: {
      apiName: "assayResults",
      displayName: "assayResults",
      pluralDisplayName: "assayResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssayResult,
    metadata: {
      apiName: "sourceSample",
      displayName: "sourceSample",
      pluralDisplayName: "sourceSample",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteVisitProducesInspection = defineLink({
  apiName: "siteVisitProducesInspection",
  one: {
    object: objSiteVisit,
    metadata: {
      apiName: "inspectionRecords",
      displayName: "inspectionRecords",
      pluralDisplayName: "inspectionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionRecord,
    metadata: {
      apiName: "sourceVisit",
      displayName: "sourceVisit",
      pluralDisplayName: "sourceVisit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteVisitYieldsSample = defineLink({
  apiName: "siteVisitYieldsSample",
  one: {
    object: objSiteVisit,
    metadata: {
      apiName: "collectedSamples",
      displayName: "collectedSamples",
      pluralDisplayName: "collectedSamples",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOreSample,
    metadata: {
      apiName: "sourceVisit",
      displayName: "sourceVisit",
      pluralDisplayName: "sourceVisit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldOperationEncompasses = defineLink({
  apiName: "fieldOperationEncompasses",
  one: {
    object: objFieldOperation,
    metadata: {
      apiName: "samples",
      displayName: "samples",
      pluralDisplayName: "samples",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOreSample,
    metadata: {
      apiName: "parentOperation",
      displayName: "parentOperation",
      pluralDisplayName: "parentOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldOperationRaisesConcern = defineLink({
  apiName: "fieldOperationRaisesConcern",
  one: {
    object: objFieldOperation,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcern,
    metadata: {
      apiName: "parentOperation",
      displayName: "parentOperation",
      pluralDisplayName: "parentOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRecordOreSample = defineCreateObjectAction({
  objectType: objOreSample,
  apiName: "record-ore-sample",
  displayName: "Record Ore Sample",
  description: "Create a new ore sample record from field collection data, capturing sample code, material type, weight, and seal status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sampleCode: reqStr(),
    collectionTimestamp: reqTs(),
    siteId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogAssayResult = defineCreateObjectAction({
  objectType: objAssayResult,
  apiName: "log-assay-result",
  displayName: "Log Assay Result",
  description: "Record a laboratory assay result linked to a source ore sample, including method, concentration, and verification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assayMethod: reqStr(),
    concentrationPpm: reqDbl(),
    targetElement: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Raise a safety concern during field operations with category, severity, and site reference, triggering human escalation if severity exceeds threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernCategory: reqStr(),
    severityLevel: reqInt(),
    reportedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleSiteVisit = defineCreateObjectAction({
  objectType: objSiteVisit,
  apiName: "schedule-site-visit",
  displayName: "Schedule Site Visit",
  description: "Create a new site visit record with purpose, scheduled times, and assigned technician for upcoming field work.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    visitPurpose: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateFieldOperation = defineCreateObjectAction({
  objectType: objFieldOperation,
  apiName: "initiate-field-operation",
  displayName: "Initiate Field Operation",
  description: "Start a new field operation graph run, transitioning through intake, advise, govern, and decide phases.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    initiatedTimestamp: reqTs(),
    currentPhase: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteInspection = defineCreateObjectAction({
  objectType: objInspectionRecord,
  apiName: "complete-inspection",
  displayName: "Complete Inspection",
  description: "Finalize an inspection record by confirming findings count and critical finding status after field completion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionType: reqStr(),
    inspectionTimestamp: reqTs(),
    siteId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
