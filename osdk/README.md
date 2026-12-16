<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-org-ilo-isco — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-org-ilo-isco-v1`
- **Display Name**: ISCO Occupational Governance
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `iscoOccupationalGovernanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `iscoOccupationalGovernanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `IscostandardCatalog` (PK: `entityId`) — Represents the ILO ISCO-08 occupational classification standard boundary declaration and catalog provenance metadata.
- `IscooccupationalNode` (PK: `entityId`) — A single occupational node within the ISCO-08 classification tree, representing a major group, sub-major group, or detailed occupation.
- `IscooperationalBlueprint` (PK: `entityId`) — An operational blueprint artifact that maps ISCO occupational nodes to concrete workforce execution plans within cloud-itonami.
- `IscomigrationRecord` (PK: `entityId`) — Tracks migration events between catalog boundaries, repositories, and ontology versions for ISCO occupational data.
- `IscocatalogBoundaryDeclaration` (PK: `entityId`) — A formal declaration artifact that establishes or resolves the boundary between catalog ownership and catalog consumption.
- `IscoworkforceCoordination` (PK: `entityId`) — Coordinates workforce alignment across occupational nodes, blueprints, and migration records within the cloud-itonami platform.
