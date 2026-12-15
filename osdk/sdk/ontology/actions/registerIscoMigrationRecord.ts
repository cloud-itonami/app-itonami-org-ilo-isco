import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerIscoMigrationRecord {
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
    fileCount: {
      displayName: 'FileCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hasSubsequentChanges: {
      displayName: 'HasSubsequentChanges';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    migrationDate: {
      displayName: 'MigrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sourceRepo: {
      displayName: 'SourceRepo';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceRevision: {
      displayName: 'SourceRevision';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalSizeBytes: {
      displayName: 'TotalSizeBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Register a new migration provenance record for ISCO artifacts migrated from an upstream repository.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fileCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasSubsequentChanges?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly migrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly sourceRepo: ActionParam.PrimitiveType<'string'>;

    readonly sourceRevision: ActionParam.PrimitiveType<'string'>;

    readonly totalSizeBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new migration provenance record for ISCO artifacts migrated from an upstream repository.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerIscoMigrationRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerIscoMigrationRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new migration provenance record for ISCO artifacts migrated from an upstream repository.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [fileCount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasSubsequentChanges]
 * @param {ActionParam.PrimitiveType<"timestamp">} migrationDate
 * @param {ActionParam.PrimitiveType<"string">} sourceRepo
 * @param {ActionParam.PrimitiveType<"string">} sourceRevision
 * @param {ActionParam.PrimitiveType<"integer">} [totalSizeBytes]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerIscoMigrationRecord extends ActionDefinition<registerIscoMigrationRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerIscoMigrationRecord';
    description: 'Register a new migration provenance record for ISCO artifacts migrated from an upstream repository.';
    displayName: 'Register ISCO Migration Record';
    modifiedEntities: {
      IscomigrationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerIscoMigrationRecord.ParamsDefinition;
    rid: 'ri.action.register-isco-migration-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-isco-migration-record';

    signatures: registerIscoMigrationRecord.Signatures;
  };
  apiName: 'registerIscoMigrationRecord';
  type: 'action';
  unsanitizedApiName: 'register-isco-migration-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerIscoMigrationRecord: registerIscoMigrationRecord = {
  apiName: 'registerIscoMigrationRecord',
  type: 'action',
  unsanitizedApiName: 'register-isco-migration-record',
  osdkMetadata: $osdkMetadata,
};
