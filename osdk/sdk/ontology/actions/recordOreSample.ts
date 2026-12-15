import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordOreSample {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    collectionTimestamp: {
      displayName: 'CollectionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isSealed: {
      displayName: 'IsSealed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    materialType: {
      displayName: 'MaterialType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sampleCode: {
      displayName: 'SampleCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siteId: {
      displayName: 'SiteId';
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
    weightGrams: {
      displayName: 'WeightGrams';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Create a new ore sample record from field collection data, capturing sample code, material type, weight, and seal status.
   */
  export interface Params {
    readonly collectionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSealed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly materialType?: ActionParam.PrimitiveType<'string'> | null;

    readonly sampleCode: ActionParam.PrimitiveType<'string'>;

    readonly siteId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weightGrams?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new ore sample record from field collection data, capturing sample code, material type, weight, and seal status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordOreSample.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordOreSample.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new ore sample record from field collection data, capturing sample code, material type, weight, and seal status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} collectionTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSealed]
 * @param {ActionParam.PrimitiveType<"string">} [materialType]
 * @param {ActionParam.PrimitiveType<"string">} sampleCode
 * @param {ActionParam.PrimitiveType<"string">} siteId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [weightGrams]
 */
export interface recordOreSample extends ActionDefinition<recordOreSample.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordOreSample';
    description: 'Create a new ore sample record from field collection data, capturing sample code, material type, weight, and seal status.';
    displayName: 'Record Ore Sample';
    modifiedEntities: {
      OreSample: {
        created: true;
        modified: false;
      };
    };
    parameters: recordOreSample.ParamsDefinition;
    rid: 'ri.action.record-ore-sample';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-ore-sample';

    signatures: recordOreSample.Signatures;
  };
  apiName: 'recordOreSample';
  type: 'action';
  unsanitizedApiName: 'record-ore-sample';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordOreSample: recordOreSample = {
  apiName: 'recordOreSample',
  type: 'action',
  unsanitizedApiName: 'record-ore-sample',
  osdkMetadata: $osdkMetadata,
};
