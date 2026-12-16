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
    alignmentScore: {
      displayName: 'AlignmentScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    coordinationScope: {
      displayName: 'CoordinationScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    coordinatorId: {
      displayName: 'CoordinatorId';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewedAt: {
      displayName: 'ReviewedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reviewStatus: {
      displayName: 'ReviewStatus';
      multiplicity: false;
      nullable: false;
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
   * Advances the review status of a workforce coordination record through the approval pipeline.
   */
  export interface Params {
    readonly alignmentScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly coordinationScope: ActionParam.PrimitiveType<'string'>;

    readonly coordinatorId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reviewStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advances the review status of a workforce coordination record through the approval pipeline.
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
 * Advances the review status of a workforce coordination record through the approval pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [alignmentScore]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} coordinationScope
 * @param {ActionParam.PrimitiveType<"string">} coordinatorId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [reviewedAt]
 * @param {ActionParam.PrimitiveType<"string">} reviewStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reviewIscoWorkforceCoordination extends ActionDefinition<reviewIscoWorkforceCoordination.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reviewIscoWorkforceCoordination';
    description: 'Advances the review status of a workforce coordination record through the approval pipeline.';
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
