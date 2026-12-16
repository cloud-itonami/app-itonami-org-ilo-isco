export const REPO_FULL_NAME = "cloud-itonami/app-itonami-org-ilo-isco" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-org-ilo-isco-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.iscooccupationalgovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOrgIloIsco" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO Occupational Governance" as const;
export const ONTOLOGY_SUMMARY = "Ontology governing the ILO ISCO-08 occupational classification boundary, catalog provenance, and workforce coordination artifacts for the cloud-itonami platform." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "iscoOccupationalGovernanceToRepositoryAnchor",
    "fromObject": "IscostandardCatalog",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "iscoOccupationalGovernanceToCanonicalParent",
    "fromObject": "IscostandardCatalog",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/isco-occupational-governance-osdk/1" as const;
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
  "IscomigrationRecord": "entityId",
  "IscocatalogBoundaryDeclaration": "entityId",
  "IscoworkforceCoordination": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "activate-isco-operational-blueprint": {
    "objectType": "IscooperationalBlueprint",
    "primaryKey": "entityId"
  },
  "promote-isco-occupational-node": {
    "objectType": "IscooccupationalNode",
    "primaryKey": "entityId"
  },
  "register-isco-migration-record": {
    "objectType": "IscomigrationRecord",
    "primaryKey": "entityId"
  },
  "resolve-catalog-boundary-declaration": {
    "objectType": "IscocatalogBoundaryDeclaration",
    "primaryKey": "entityId"
  },
  "review-isco-workforce-coordination": {
    "objectType": "IscoworkforceCoordination",
    "primaryKey": "entityId"
  },
  "sync-isco-standard-catalog": {
    "objectType": "IscostandardCatalog",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
