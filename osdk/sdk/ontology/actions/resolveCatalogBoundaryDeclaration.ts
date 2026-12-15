import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace resolveCatalogBoundaryDeclaration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    declarationDate: {
      displayName: 'DeclarationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    declaringRepo: {
      displayName: 'DeclaringRepo';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    resolutionNote: {
      displayName: 'ResolutionNote';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetRepo: {
      displayName: 'TargetRepo';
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
   * Mark a catalog boundary declaration as resolved, recording the final decision on catalog placement between repositories.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declarationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly declaringRepo: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly resolutionNote?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetRepo: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a catalog boundary declaration as resolved, recording the final decision on catalog placement between repositories.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resolveCatalogBoundaryDeclaration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resolveCatalogBoundaryDeclaration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a catalog boundary declaration as resolved, recording the final decision on catalog placement between repositories.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} declarationDate
 * @param {ActionParam.PrimitiveType<"string">} declaringRepo
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"string">} [resolutionNote]
 * @param {ActionParam.PrimitiveType<"string">} targetRepo
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface resolveCatalogBoundaryDeclaration extends ActionDefinition<resolveCatalogBoundaryDeclaration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resolveCatalogBoundaryDeclaration';
    description: 'Mark a catalog boundary declaration as resolved, recording the final decision on catalog placement between repositories.';
    displayName: 'Resolve Catalog Boundary Declaration';
    modifiedEntities: {
      IscocatalogBoundaryDeclaration: {
        created: true;
        modified: false;
      };
    };
    parameters: resolveCatalogBoundaryDeclaration.ParamsDefinition;
    rid: 'ri.action.resolve-catalog-boundary-declaration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'resolve-catalog-boundary-declaration';

    signatures: resolveCatalogBoundaryDeclaration.Signatures;
  };
  apiName: 'resolveCatalogBoundaryDeclaration';
  type: 'action';
  unsanitizedApiName: 'resolve-catalog-boundary-declaration';
  osdkMetadata: typeof $osdkMetadata;
}

export const resolveCatalogBoundaryDeclaration: resolveCatalogBoundaryDeclaration = {
  apiName: 'resolveCatalogBoundaryDeclaration',
  type: 'action',
  unsanitizedApiName: 'resolve-catalog-boundary-declaration',
  osdkMetadata: $osdkMetadata,
};
