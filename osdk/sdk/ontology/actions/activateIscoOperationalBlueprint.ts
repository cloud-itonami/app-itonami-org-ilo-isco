import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateIscoOperationalBlueprint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blueprintCode: {
      displayName: 'BlueprintCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complexityScore: {
      displayName: 'ComplexityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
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
    lastModifiedAt: {
      displayName: 'LastModifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    linkedIscoCode: {
      displayName: 'LinkedIscoCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationalScope: {
      displayName: 'OperationalScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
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
   * Transition an operational blueprint from draft to active status, linking it to its corresponding ISCO occupational node.
   */
  export interface Params {
    readonly blueprintCode: ActionParam.PrimitiveType<'string'>;

    readonly complexityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastModifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly linkedIscoCode: ActionParam.PrimitiveType<'string'>;

    readonly operationalScope: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transition an operational blueprint from draft to active status, linking it to its corresponding ISCO occupational node.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateIscoOperationalBlueprint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateIscoOperationalBlueprint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transition an operational blueprint from draft to active status, linking it to its corresponding ISCO occupational node.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} blueprintCode
 * @param {ActionParam.PrimitiveType<"double">} [complexityScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} linkedIscoCode
 * @param {ActionParam.PrimitiveType<"string">} operationalScope
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateIscoOperationalBlueprint extends ActionDefinition<activateIscoOperationalBlueprint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateIscoOperationalBlueprint';
    description: 'Transition an operational blueprint from draft to active status, linking it to its corresponding ISCO occupational node.';
    displayName: 'Activate ISCO Operational Blueprint';
    modifiedEntities: {
      IscooperationalBlueprint: {
        created: true;
        modified: false;
      };
    };
    parameters: activateIscoOperationalBlueprint.ParamsDefinition;
    rid: 'ri.action.activate-isco-operational-blueprint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-isco-operational-blueprint';

    signatures: activateIscoOperationalBlueprint.Signatures;
  };
  apiName: 'activateIscoOperationalBlueprint';
  type: 'action';
  unsanitizedApiName: 'activate-isco-operational-blueprint';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateIscoOperationalBlueprint: activateIscoOperationalBlueprint = {
  apiName: 'activateIscoOperationalBlueprint',
  type: 'action',
  unsanitizedApiName: 'activate-isco-operational-blueprint',
  osdkMetadata: $osdkMetadata,
};
