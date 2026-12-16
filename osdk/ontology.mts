import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIscostandardCatalog = defineObject({
  apiName: "IscostandardCatalog",
  displayName: "ISCO Standard Catalog",
  pluralDisplayName: "ISCO Standard Catalogs",
  description: "Represents the ILO ISCO-08 occupational classification standard boundary declaration and catalog provenance metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    catalogVersion: str(),
    sourceOrigin: str(),
    boundaryDeclared: bool(),
    nodeCount: int(),
    lastSyncedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIscooccupationalNode = defineObject({
  apiName: "IscooccupationalNode",
  displayName: "ISCO Occupational Node",
  pluralDisplayName: "ISCO Occupational Nodes",
  description: "A single occupational node within the ISCO-08 classification tree, representing a major group, sub-major group, or detailed occupation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iscoCode: str(),
    titleEn: str(),
    titleJa: str(),
    hierarchyLevel: int(),
    promotedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIscooperationalBlueprint = defineObject({
  apiName: "IscooperationalBlueprint",
  displayName: "ISCO Operational Blueprint",
  pluralDisplayName: "ISCO Operational Blueprints",
  description: "An operational blueprint artifact that maps ISCO occupational nodes to concrete workforce execution plans within cloud-itonami.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintCode: str(),
    activatedAt: ts(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIscomigrationRecord = defineObject({
  apiName: "IscomigrationRecord",
  displayName: "ISCO Migration Record",
  pluralDisplayName: "ISCO Migration Records",
  description: "Tracks migration events between catalog boundaries, repositories, and ontology versions for ISCO occupational data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceRepo: str(),
    targetRepo: str(),
    migrationStatus: str(),
    recordCount: int(),
    migratedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIscocatalogBoundaryDeclaration = defineObject({
  apiName: "IscocatalogBoundaryDeclaration",
  displayName: "ISCO Catalog Boundary Declaration",
  pluralDisplayName: "ISCO Catalog Boundary Declarations",
  description: "A formal declaration artifact that establishes or resolves the boundary between catalog ownership and catalog consumption.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    declaringRepo: str(),
    targetRepo: str(),
    declarationType: str(),
    resolved: bool(),
    declaredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIscoworkforceCoordination = defineObject({
  apiName: "IscoworkforceCoordination",
  displayName: "ISCO Workforce Coordination",
  pluralDisplayName: "ISCO Workforce Coordinations",
  description: "Coordinates workforce alignment across occupational nodes, blueprints, and migration records within the cloud-itonami platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    coordinationScope: str(),
    reviewStatus: str(),
    coordinatorId: str(),
    alignmentScore: dbl(),
    reviewedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCatalogContainsNode = defineLink({
  apiName: "catalogContainsNode",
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
      apiName: "parentCatalog",
      displayName: "parentCatalog",
      pluralDisplayName: "parentCatalog",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNodeMappedToBlueprint = defineLink({
  apiName: "nodeMappedToBlueprint",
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
      apiName: "mappedNode",
      displayName: "mappedNode",
      pluralDisplayName: "mappedNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationBridgesRepos = defineLink({
  apiName: "migrationBridgesRepos",
  one: {
    object: objIscomigrationRecord,
    metadata: {
      apiName: "boundaryDeclarations",
      displayName: "boundaryDeclarations",
      pluralDisplayName: "boundaryDeclarations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIscocatalogBoundaryDeclaration,
    metadata: {
      apiName: "migrationRecord",
      displayName: "migrationRecord",
      pluralDisplayName: "migrationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoordinationCoversBlueprint = defineLink({
  apiName: "coordinationCoversBlueprint",
  one: {
    object: objIscoworkforceCoordination,
    metadata: {
      apiName: "coordinatedBlueprints",
      displayName: "coordinatedBlueprints",
      pluralDisplayName: "coordinatedBlueprints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIscooperationalBlueprint,
    metadata: {
      apiName: "coordinatingRecord",
      displayName: "coordinatingRecord",
      pluralDisplayName: "coordinatingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeclarationResolvesCatalog = defineLink({
  apiName: "declarationResolvesCatalog",
  one: {
    object: objIscocatalogBoundaryDeclaration,
    metadata: {
      apiName: "resolvedCatalogs",
      displayName: "resolvedCatalogs",
      pluralDisplayName: "resolvedCatalogs",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "iscoOccupationalGovernanceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "iscoOccupationalGovernanceGovernedRecords",
      displayName: "iscoOccupationalGovernanceGovernedRecords",
      pluralDisplayName: "iscoOccupationalGovernanceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIscostandardCatalog,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "iscoOccupationalGovernanceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "iscoOccupationalGovernanceDomainItems",
      displayName: "iscoOccupationalGovernanceDomainItems",
      pluralDisplayName: "iscoOccupationalGovernanceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIscostandardCatalog,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateIscoOperationalBlueprint = defineCreateObjectAction({
  objectType: objIscooperationalBlueprint,
  apiName: "activate-isco-operational-blueprint",
  displayName: "Activate ISCO Operational Blueprint",
  description: "Activates an operational blueprint by setting executionMode to VALIDATE_AND_EXECUTE and recording the activation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintCode: reqStr(),
    activatedAt: reqTs(),
    statusLabel: reqStr(),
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
  description: "Promotes an occupational node into active governance within the ISCO-08 hierarchy, recording the promotion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iscoCode: reqStr(),
    titleEn: reqStr(),
    titleJa: reqStr(),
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
  description: "Registers a new migration event between catalog boundaries and repositories for occupational data tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceRepo: reqStr(),
    targetRepo: reqStr(),
    migrationStatus: reqStr(),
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
  description: "Marks a boundary declaration as resolved when the catalog ownership conflict between repositories has been adjudicated.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    declaringRepo: reqStr(),
    targetRepo: reqStr(),
    declarationType: reqStr(),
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
  description: "Advances the review status of a workforce coordination record through the approval pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    coordinationScope: reqStr(),
    reviewStatus: reqStr(),
    coordinatorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncIscoStandardCatalog = defineCreateObjectAction({
  objectType: objIscostandardCatalog,
  apiName: "sync-isco-standard-catalog",
  displayName: "Sync ISCO Standard Catalog",
  description: "Triggers synchronization of the ISCO-08 standard catalog metadata with the upstream ILO source, updating lastSyncedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    catalogVersion: reqStr(),
    sourceOrigin: reqStr(),
    boundaryDeclared: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
