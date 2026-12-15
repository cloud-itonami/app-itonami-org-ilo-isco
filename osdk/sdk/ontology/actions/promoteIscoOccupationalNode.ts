import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteIscoOccupationalNode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hierarchyLevel: {
      displayName: 'HierarchyLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    iscoCode: {
      displayName: 'IscoCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iscoTitle: {
      displayName: 'IscoTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iscoTitleJa: {
      displayName: 'IscoTitleJa';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isUnitGroup: {
      displayName: 'IsUnitGroup';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    parentCode: {
      displayName: 'ParentCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Promote an occupational node from draft to active status within the ISCO-08 hierarchy, validating parent-child relationships.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hierarchyLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly iscoCode: ActionParam.PrimitiveType<'string'>;

    readonly iscoTitle: ActionParam.PrimitiveType<'string'>;

    readonly iscoTitleJa: ActionParam.PrimitiveType<'string'>;

    readonly isUnitGroup?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly parentCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promote an occupational node from draft to active status within the ISCO-08 hierarchy, validating parent-child relationships.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteIscoOccupationalNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteIscoOccupationalNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promote an occupational node from draft to active status within the ISCO-08 hierarchy, validating parent-child relationships.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [hierarchyLevel]
 * @param {ActionParam.PrimitiveType<"string">} iscoCode
 * @param {ActionParam.PrimitiveType<"string">} iscoTitle
 * @param {ActionParam.PrimitiveType<"string">} iscoTitleJa
 * @param {ActionParam.PrimitiveType<"boolean">} [isUnitGroup]
 * @param {ActionParam.PrimitiveType<"string">} [parentCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteIscoOccupationalNode extends ActionDefinition<promoteIscoOccupationalNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteIscoOccupationalNode';
    description: 'Promote an occupational node from draft to active status within the ISCO-08 hierarchy, validating parent-child relationships.';
    displayName: 'Promote ISCO Occupational Node';
    modifiedEntities: {
      IscooccupationalNode: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteIscoOccupationalNode.ParamsDefinition;
    rid: 'ri.action.promote-isco-occupational-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-isco-occupational-node';

    signatures: promoteIscoOccupationalNode.Signatures;
  };
  apiName: 'promoteIscoOccupationalNode';
  type: 'action';
  unsanitizedApiName: 'promote-isco-occupational-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteIscoOccupationalNode: promoteIscoOccupationalNode = {
  apiName: 'promoteIscoOccupationalNode',
  type: 'action',
  unsanitizedApiName: 'promote-isco-occupational-node',
  osdkMetadata: $osdkMetadata,
};
