import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IscooccupationalNode } from './IscooccupationalNode.js';
import type { IscoworkforceCoordination } from './IscoworkforceCoordination.js';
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

export namespace IscooperationalBlueprint {
  export type PropertyKeys =
    | 'blueprintCode'
    | 'complexityScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastModifiedAt'
    | 'linkedIscoCode'
    | 'operationalScope'
    | 'status'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coordinatingWorkforce: $SingleLinkAccessor<IscoworkforceCoordination>;
    readonly linkedOccupationalNode: $SingleLinkAccessor<IscooccupationalNode>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BlueprintCode'
     */
    readonly blueprintCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComplexityScore'
     */
    readonly complexityScore: $PropType['double'] | undefined;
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
     *   display name: 'LastModifiedAt'
     */
    readonly lastModifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LinkedIscoCode'
     */
    readonly linkedIscoCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationalScope'
     */
    readonly operationalScope: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<IscooperationalBlueprint, IscooperationalBlueprint.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IscooperationalBlueprint.Props = keyof IscooperationalBlueprint.Props,
  > = $Osdk.Instance<IscooperationalBlueprint, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IscooperationalBlueprint.Props = keyof IscooperationalBlueprint.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IscooperationalBlueprint extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IscooperationalBlueprint';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IscooperationalBlueprint.ObjectSet;
    props: IscooperationalBlueprint.Props;
    linksType: IscooperationalBlueprint.Links;
    strictProps: IscooperationalBlueprint.StrictProps;
    requiredProps: 'entityId';
    apiName: 'IscooperationalBlueprint';
    description: 'An operational blueprint artifact tied to a specific ISCO occupational code, used for workforce planning and role definition within the cloud-itonami platform.';
    displayName: 'ISCO Operational Blueprint';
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
      coordinatingWorkforce: $ObjectMetadata.Link<IscoworkforceCoordination, false>;
      linkedOccupationalNode: $ObjectMetadata.Link<IscooccupationalNode, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BlueprintCode'
       */
      blueprintCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComplexityScore'
       */
      complexityScore: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'LastModifiedAt'
       */
      lastModifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LinkedIscoCode'
       */
      linkedIscoCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationalScope'
       */
      operationalScope: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.IscooperationalBlueprint';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const IscooperationalBlueprint = {
  type: 'object',
  apiName: 'IscooperationalBlueprint',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IscooperationalBlueprint',
  },
} satisfies IscooperationalBlueprint & { internalDoNotUseMetadata: { rid: string } } as IscooperationalBlueprint;
