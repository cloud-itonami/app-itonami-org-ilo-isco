import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reviewIscoWorkforceCoordination {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeOccupationCount: {
      displayName: 'ActiveOccupationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    coordinationScope: {
      displayName: 'CoordinationScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    coordinatorName: {
      displayName: 'CoordinatorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    lastReviewedAt: {
      displayName: 'LastReviewedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reviewCadence: {
      displayName: 'ReviewCadence';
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
   * Perform a periodic review of workforce coordination activities, updating the lastReviewedAt timestamp and active occupation counts.
   */
  export interface Params {
    readonly activeOccupationCount: ActionParam.PrimitiveType<'integer'>;

    readonly coordinationScope: ActionParam.PrimitiveType<'string'>;

    readonly coordinatorName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastReviewedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reviewCadence?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Perform a periodic review of workforce coordination activities, updating the lastReviewedAt timestamp and active occupation counts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reviewIscoWorkforceCoordination.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reviewIscoWorkforceCoordination.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Perform a periodic review of workforce coordination activities, updating the lastReviewedAt timestamp and active occupation counts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} activeOccupationCount
 * @param {ActionParam.PrimitiveType<"string">} coordinationScope
 * @param {ActionParam.PrimitiveType<"string">} coordinatorName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReviewedAt]
 * @param {ActionParam.PrimitiveType<"string">} [reviewCadence]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reviewIscoWorkforceCoordination extends ActionDefinition<reviewIscoWorkforceCoordination.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reviewIscoWorkforceCoordination';
    description: 'Perform a periodic review of workforce coordination activities, updating the lastReviewedAt timestamp and active occupation counts.';
    displayName: 'Review ISCO Workforce Coordination';
    modifiedEntities: {
      IscoworkforceCoordination: {
        created: true;
        modified: false;
      };
    };
    parameters: reviewIscoWorkforceCoordination.ParamsDefinition;
    rid: 'ri.action.review-isco-workforce-coordination';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'review-isco-workforce-coordination';

    signatures: reviewIscoWorkforceCoordination.Signatures;
  };
  apiName: 'reviewIscoWorkforceCoordination';
  type: 'action';
  unsanitizedApiName: 'review-isco-workforce-coordination';
  osdkMetadata: typeof $osdkMetadata;
}

export const reviewIscoWorkforceCoordination: reviewIscoWorkforceCoordination = {
  apiName: 'reviewIscoWorkforceCoordination',
  type: 'action',
  unsanitizedApiName: 'review-isco-workforce-coordination',
  osdkMetadata: $osdkMetadata,
};
