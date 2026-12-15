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
  description: "Common governed interface for cloud-itonami/app-itonami-org-ilo-isco under ADR-2608130100 and ADR-0093.",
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

export const objIscostandardCatalog = defineObject({
  apiName: "IscostandardCatalog",
  displayName: "ISCO-08 Standard Catalog",
  pluralDisplayName: "ISCO-08 Standard Catalogs",
  description: "The authoritative catalog boundary for the ILO ISCO-08 occupational classification standard, representing the canonical source of occupational codes and titles.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    standardCode: str(),
    issuingBody: str(),
    catalogRevision: str(),
    nodeCount: int(),
    lastSyncedAt: ts(),
    isAuthoritative: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIscooccupationalNode = defineObject({
  apiName: "IscooccupationalNode",
  displayName: "ISCO Occupational Node",
  pluralDisplayName: "ISCO Occupational Nodes",
  description: "A single occupational node within the ISCO-08 classification tree, representing a major group, sub-major group, minor group, or unit group.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iscoCode: str(),
    iscoTitle: str(),
    iscoTitleJa: str(),
    hierarchyLevel: int(),
    parentCode: str(),
    isUnitGroup: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIscooperationalBlueprint = defineObject({
  apiName: "IscooperationalBlueprint",
  displayName: "ISCO Operational Blueprint",
  pluralDisplayName: "ISCO Operational Blueprints",
  description: "An operational blueprint artifact tied to a specific ISCO occupational code, used for workforce planning and role definition within the cloud-itonami platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintCode: str(),
    linkedIscoCode: str(),
    operationalScope: str(),
    status: str(),
    complexityScore: dbl(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIscocatalogBoundaryDeclaration = defineObject({
  apiName: "IscocatalogBoundaryDeclaration",
  displayName: "ISCO Catalog Boundary Declaration",
  pluralDisplayName: "ISCO Catalog Boundary Declarations",
  description: "A formal declaration artifact that asserts which repository holds the authoritative ISCO-08 catalog boundary, used to resolve catalog placement disputes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    declaringRepo: str(),
    targetRepo: str(),
    declarationDate: ts(),
    isResolved: bool(),
    resolutionNote: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIscomigrationRecord = defineObject({
  apiName: "IscomigrationRecord",
  displayName: "ISCO Migration Record",
  pluralDisplayName: "ISCO Migration Records",
  description: "A record tracking the migration provenance of ISCO artifacts from upstream sources into the cloud-itonami ecosystem.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceRepo: str(),
    sourceRevision: str(),
    migrationDate: ts(),
    fileCount: int(),
    totalSizeBytes: int(),
    hasSubsequentChanges: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIscoworkforceCoordination = defineObject({
  apiName: "IscoworkforceCoordination",
  displayName: "ISCO Workforce Coordination",
  pluralDisplayName: "ISCO Workforce Coordinations",
  description: "A coordination artifact linking ISCO occupational data to workforce planning activities within the cloud-itonami organization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    coordinationScope: str(),
    coordinatorName: str(),
    activeOccupationCount: int(),
    reviewCadence: str(),
    lastReviewedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCatalogContainsOccupationalNode = defineLink({
  apiName: "catalogContainsOccupationalNode",
  one: {
    object: objIscostandardCatalog,
    metadata: {
      apiName: "occupationalNodes",
      displayName: "occupationalNodes",
      pluralDisplayName: "occupationalNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIscooccupationalNode,
    metadata: {
      apiName: "containingCatalog",
      displayName: "containingCatalog",
      pluralDisplayName: "containingCatalog",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOccupationalNodeHasBlueprint = defineLink({
  apiName: "occupationalNodeHasBlueprint",
  one: {
    object: objIscooccupationalNode,
    metadata: {
      apiName: "operationalBlueprints",
      displayName: "operationalBlueprints",
      pluralDisplayName: "operationalBlueprints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIscooperationalBlueprint,
    metadata: {
      apiName: "linkedOccupationalNode",
      displayName: "linkedOccupationalNode",
      pluralDisplayName: "linkedOccupationalNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBoundaryDeclarationPointsToCatalog = defineLink({
  apiName: "boundaryDeclarationPointsToCatalog",
  one: {
    object: objIscocatalogBoundaryDeclaration,
    metadata: {
      apiName: "declaredCatalogs",
      displayName: "declaredCatalogs",
      pluralDisplayName: "declaredCatalogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIscostandardCatalog,
    metadata: {
      apiName: "declaringDeclaration",
      displayName: "declaringDeclaration",
      pluralDisplayName: "declaringDeclaration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationRecordCoversCatalog = defineLink({
  apiName: "migrationRecordCoversCatalog",
  one: {
    object: objIscomigrationRecord,
    metadata: {
      apiName: "migratedCatalogs",
      displayName: "migratedCatalogs",
      pluralDisplayName: "migratedCatalogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIscostandardCatalog,
    metadata: {
      apiName: "migrationRecords",
      displayName: "migrationRecords",
      pluralDisplayName: "migrationRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkforceCoordinationManagesBlueprints = defineLink({
  apiName: "workforceCoordinationManagesBlueprints",
  one: {
    object: objIscoworkforceCoordination,
    metadata: {
      apiName: "managedBlueprints",
      displayName: "managedBlueprints",
      pluralDisplayName: "managedBlueprints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIscooperationalBlueprint,
    metadata: {
      apiName: "coordinatingWorkforce",
      displayName: "coordinatingWorkforce",
      pluralDisplayName: "coordinatingWorkforce",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSyncIscoStandardCatalog = defineCreateObjectAction({
  objectType: objIscostandardCatalog,
  apiName: "sync-isco-standard-catalog",
  displayName: "Sync ISCO Standard Catalog",
  description: "Synchronize the ISCO-08 standard catalog from the authoritative ILO source, updating node counts and revision metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    standardCode: reqStr(),
    issuingBody: reqStr(),
    catalogRevision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteIscoOccupationalNode = defineCreateObjectAction({
  objectType: objIscooccupationalNode,
  apiName: "promote-isco-occupational-node",
  displayName: "Promote ISCO Occupational Node",
  description: "Promote an occupational node from draft to active status within the ISCO-08 hierarchy, validating parent-child relationships.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iscoCode: reqStr(),
    iscoTitle: reqStr(),
    iscoTitleJa: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveCatalogBoundaryDeclaration = defineCreateObjectAction({
  objectType: objIscocatalogBoundaryDeclaration,
  apiName: "resolve-catalog-boundary-declaration",
  displayName: "Resolve Catalog Boundary Declaration",
  description: "Mark a catalog boundary declaration as resolved, recording the final decision on catalog placement between repositories.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    declaringRepo: reqStr(),
    targetRepo: reqStr(),
    declarationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterIscoMigrationRecord = defineCreateObjectAction({
  objectType: objIscomigrationRecord,
  apiName: "register-isco-migration-record",
  displayName: "Register ISCO Migration Record",
  description: "Register a new migration provenance record for ISCO artifacts migrated from an upstream repository.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceRepo: reqStr(),
    sourceRevision: reqStr(),
    migrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateIscoOperationalBlueprint = defineCreateObjectAction({
  objectType: objIscooperationalBlueprint,
  apiName: "activate-isco-operational-blueprint",
  displayName: "Activate ISCO Operational Blueprint",
  description: "Transition an operational blueprint from draft to active status, linking it to its corresponding ISCO occupational node.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintCode: reqStr(),
    linkedIscoCode: reqStr(),
    operationalScope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReviewIscoWorkforceCoordination = defineCreateObjectAction({
  objectType: objIscoworkforceCoordination,
  apiName: "review-isco-workforce-coordination",
  displayName: "Review ISCO Workforce Coordination",
  description: "Perform a periodic review of workforce coordination activities, updating the lastReviewedAt timestamp and active occupation counts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    coordinationScope: reqStr(),
    coordinatorName: reqStr(),
    activeOccupationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
