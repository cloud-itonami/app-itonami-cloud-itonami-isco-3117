import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logAssayResult {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    analysisTimestamp: {
      displayName: 'AnalysisTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    assayMethod: {
      displayName: 'AssayMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    concentrationPpm: {
      displayName: 'ConcentrationPpm';
      multiplicity: false;
      nullable: false;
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    targetElement: {
      displayName: 'TargetElement';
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
   * Record a laboratory assay result linked to a source ore sample, including method, concentration, and verification status.
   */
  export interface Params {
    readonly analysisTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly assayMethod: ActionParam.PrimitiveType<'string'>;

    readonly concentrationPpm: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly targetElement: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a laboratory assay result linked to a source ore sample, including method, concentration, and verification status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logAssayResult.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logAssayResult.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a laboratory assay result linked to a source ore sample, including method, concentration, and verification status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [analysisTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} assayMethod
 * @param {ActionParam.PrimitiveType<"double">} concentrationPpm
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} targetElement
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logAssayResult extends ActionDefinition<logAssayResult.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logAssayResult';
    description: 'Record a laboratory assay result linked to a source ore sample, including method, concentration, and verification status.';
    displayName: 'Log Assay Result';
    modifiedEntities: {
      AssayResult: {
        created: true;
        modified: false;
      };
    };
    parameters: logAssayResult.ParamsDefinition;
    rid: 'ri.action.log-assay-result';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-assay-result';

    signatures: logAssayResult.Signatures;
  };
  apiName: 'logAssayResult';
  type: 'action';
  unsanitizedApiName: 'log-assay-result';
  osdkMetadata: typeof $osdkMetadata;
}

export const logAssayResult: logAssayResult = {
  apiName: 'logAssayResult',
  type: 'action',
  unsanitizedApiName: 'log-assay-result',
  osdkMetadata: $osdkMetadata,
};
