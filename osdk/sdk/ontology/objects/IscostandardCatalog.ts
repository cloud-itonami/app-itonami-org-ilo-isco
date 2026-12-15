import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IscooccupationalNode } from './IscooccupationalNode.js';
import type { IscocatalogBoundaryDeclaration } from './IscocatalogBoundaryDeclaration.js';
import type { IscomigrationRecord } from './IscomigrationRecord.js';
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

export namespace IscostandardCatalog {
  export type PropertyKeys =
    | 'catalogRevision'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isAuthoritative'
    | 'issuingBody'
    | 'lastSyncedAt'
    | 'nodeCount'
    | 'standardCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly declaringDeclaration: $SingleLinkAccessor<IscocatalogBoundaryDeclaration>;
    readonly migrationRecords: $SingleLinkAccessor<IscomigrationRecord>;
    readonly occupationalNodes: IscooccupationalNode.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CatalogRevision'
     */
    readonly catalogRevision: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsAuthoritative'
     */
    readonly isAuthoritative: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuingBody'
     */
    readonly issuingBody: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSyncedAt'
     */
    readonly lastSyncedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NodeCount'
     */
    readonly nodeCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StandardCode'
     */
    readonly standardCode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<IscostandardCatalog, IscostandardCatalog.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IscostandardCatalog.Props = keyof IscostandardCatalog.Props,
  > = $Osdk.Instance<IscostandardCatalog, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IscostandardCatalog.Props = keyof IscostandardCatalog.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IscostandardCatalog extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IscostandardCatalog';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IscostandardCatalog.ObjectSet;
    props: IscostandardCatalog.Props;
    linksType: IscostandardCatalog.Links;
    strictProps: IscostandardCatalog.StrictProps;
    requiredProps: 'entityId';
    apiName: 'IscostandardCatalog';
    description: 'The authoritative catalog boundary for the ILO ISCO-08 occupational classification standard, representing the canonical source of occupational codes and titles.';
    displayName: 'ISCO-08 Standard Catalog';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      declaringDeclaration: $ObjectMetadata.Link<IscocatalogBoundaryDeclaration, false>;
      migrationRecords: $ObjectMetadata.Link<IscomigrationRecord, false>;
      occupationalNodes: $ObjectMetadata.Link<IscooccupationalNode, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CatalogRevision'
       */
      catalogRevision: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsAuthoritative'
       */
      isAuthoritative: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuingBody'
       */
      issuingBody: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSyncedAt'
       */
      lastSyncedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NodeCount'
       */
      nodeCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StandardCode'
       */
      standardCode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.IscostandardCatalog';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const IscostandardCatalog = {
  type: 'object',
  apiName: 'IscostandardCatalog',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IscostandardCatalog',
  },
} satisfies IscostandardCatalog & { internalDoNotUseMetadata: { rid: string } } as IscostandardCatalog;
