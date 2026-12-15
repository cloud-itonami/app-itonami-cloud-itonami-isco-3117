export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3117" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-311-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.miningmetallurgytechnicianisco3117" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3117" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mining & Metallurgical Technician Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 code 3117 field data collection, sample testing, and inspection support workflows for mining and metallurgical technicians." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mining-metallurgy-technician-isco-3117-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OreSample": "entityId",
  "AssayResult": "entityId",
  "InspectionRecord": "entityId",
  "SiteVisit": "entityId",
  "SafetyConcern": "entityId",
  "FieldOperation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "record-ore-sample": {
    "objectType": "OreSample",
    "primaryKey": "entityId"
  },
  "log-assay-result": {
    "objectType": "AssayResult",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "schedule-site-visit": {
    "objectType": "SiteVisit",
    "primaryKey": "entityId"
  },
  "initiate-field-operation": {
    "objectType": "FieldOperation",
    "primaryKey": "entityId"
  },
  "complete-inspection": {
    "objectType": "InspectionRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
