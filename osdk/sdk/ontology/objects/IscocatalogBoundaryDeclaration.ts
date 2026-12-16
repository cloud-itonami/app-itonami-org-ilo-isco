import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IscomigrationRecord } from './IscomigrationRecord.js';
import type { IscostandardCatalog } from './IscostandardCatalog.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace IscocatalogBoundaryDeclaration {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'declarationType'
    | 'declaredAt'
    | 'declaringRepo'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'resolved'
    | 'targetRepo'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly migrationRecord: $SingleLinkAccessor<IscomigrationRecord>;
    readonly resolvedCatalogs: IscostandardCatalog.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeclarationType'
     */
    readonly declarationType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeclaredAt'
     */
    readonly declaredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeclaringRepo'
     */
    readonly declaringRepo: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Resolved'
     */
    readonly resolved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetRepo'
     */
    readonly targetRepo: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<
    IscocatalogBoundaryDeclaration,
    IscocatalogBoundaryDeclaration.ObjectSet
  > {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IscocatalogBoundaryDeclaration.Props = keyof IscocatalogBoundaryDeclaration.Props,
  > = $Osdk.Instance<IscocatalogBoundaryDeclaration, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IscocatalogBoundaryDeclaration.Props = keyof IscocatalogBoundaryDeclaration.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IscocatalogBoundaryDeclaration extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IscocatalogBoundaryDeclaration';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IscocatalogBoundaryDeclaration.ObjectSet;
    props: IscocatalogBoundaryDeclaration.Props;
    linksType: IscocatalogBoundaryDeclaration.Links;
    strictProps: IscocatalogBoundaryDeclaration.StrictProps;
    requiredProps: 'entityId';
    apiName: 'IscocatalogBoundaryDeclaration';
    description: 'A formal declaration artifact that establishes or resolves the boundary between catalog ownership and catalog consumption.';
    displayName: 'ISCO Catalog Boundary Declaration';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      migrationRecord: $ObjectMetadata.Link<IscomigrationRecord, false>;
      resolvedCatalogs: $ObjectMetadata.Link<IscostandardCatalog, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeclarationType'
       */
      declarationType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeclaredAt'
       */
      declaredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeclaringRepo'
       */
      declaringRepo: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Resolved'
       */
      resolved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetRepo'
       */
      targetRepo: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.IscocatalogBoundaryDeclaration';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const IscocatalogBoundaryDeclaration = {
  type: 'object',
  apiName: 'IscocatalogBoundaryDeclaration',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IscocatalogBoundaryDeclaration',
  },
} satisfies IscocatalogBoundaryDeclaration & {
  internalDoNotUseMetadata: { rid: string };
} as IscocatalogBoundaryDeclaration;
