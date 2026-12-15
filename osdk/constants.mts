export const REPO_FULL_NAME = "cloud-itonami/app-itonami-org-ilo-isco" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-org-ilo-isco-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.iloiscooccupationalclassification" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOrgIloIsco" as const;
export const ONTOLOGY_DISPLAY_NAME = "ILO ISCO-08 Occupational Classification Boundary" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the ILO ISCO-08 occupational classification standard boundary, covering the source-standard catalog, occupational nodes, and workforce coordination artifacts within the cloud-itonami ecos" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ilo-isco-occupational-classification-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IscostandardCatalog": "entityId",
  "IscooccupationalNode": "entityId",
  "IscooperationalBlueprint": "entityId",
  "IscocatalogBoundaryDeclaration": "entityId",
  "IscomigrationRecord": "entityId",
  "IscoworkforceCoordination": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "sync-isco-standard-catalog": {
    "objectType": "IscostandardCatalog",
    "primaryKey": "entityId"
  },
  "promote-isco-occupational-node": {
    "objectType": "IscooccupationalNode",
    "primaryKey": "entityId"
  },
  "resolve-catalog-boundary-declaration": {
    "objectType": "IscocatalogBoundaryDeclaration",
    "primaryKey": "entityId"
  },
  "register-isco-migration-record": {
    "objectType": "IscomigrationRecord",
    "primaryKey": "entityId"
  },
  "activate-isco-operational-blueprint": {
    "objectType": "IscooperationalBlueprint",
    "primaryKey": "entityId"
  },
  "review-isco-workforce-coordination": {
    "objectType": "IscoworkforceCoordination",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
