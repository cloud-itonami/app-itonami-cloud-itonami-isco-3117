import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateFieldOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentPhase: {
      displayName: 'CurrentPhase';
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
    initiatedTimestamp: {
      displayName: 'InitiatedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operationType: {
      displayName: 'OperationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    technicianId: {
      displayName: 'TechnicianId';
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
   * Start a new field operation graph run, transitioning through intake, advise, govern, and decide phases.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhase: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly initiatedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operationType: ActionParam.PrimitiveType<'string'>;

    readonly technicianId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Start a new field operation graph run, transitioning through intake, advise, govern, and decide phases.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateFieldOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateFieldOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Start a new field operation graph run, transitioning through intake, advise, govern, and decide phases.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentPhase
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} initiatedTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} operationType
 * @param {ActionParam.PrimitiveType<"string">} [technicianId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateFieldOperation extends ActionDefinition<initiateFieldOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateFieldOperation';
    description: 'Start a new field operation graph run, transitioning through intake, advise, govern, and decide phases.';
    displayName: 'Initiate Field Operation';
    modifiedEntities: {
      FieldOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateFieldOperation.ParamsDefinition;
    rid: 'ri.action.initiate-field-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-field-operation';

    signatures: initiateFieldOperation.Signatures;
  };
  apiName: 'initiateFieldOperation';
  type: 'action';
  unsanitizedApiName: 'initiate-field-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateFieldOperation: initiateFieldOperation = {
  apiName: 'initiateFieldOperation',
  type: 'action',
  unsanitizedApiName: 'initiate-field-operation',
  osdkMetadata: $osdkMetadata,
};
