import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerContractorUei {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dearCompliant: {
      displayName: 'DearCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    expirationDate: {
      displayName: 'ExpirationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registrationStatus: {
      displayName: 'RegistrationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    samSubpart411Compliant: {
      displayName: 'SamSubpart411Compliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    uniqueEntityId: {
      displayName: 'UniqueEntityId';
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
   * Creates or updates a contractor registration record with a SAM.gov Unique Entity ID and evaluates initial compliance flags.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dearCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expirationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly registrationStatus: ActionParam.PrimitiveType<'string'>;

    readonly samSubpart411Compliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly uniqueEntityId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a contractor registration record with a SAM.gov Unique Entity ID and evaluates initial compliance flags.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerContractorUei.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerContractorUei.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a contractor registration record with a SAM.gov Unique Entity ID and evaluates initial compliance flags.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [dearCompliant]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expirationDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} registrationStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [samSubpart411Compliant]
 * @param {ActionParam.PrimitiveType<"string">} uniqueEntityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerContractorUei extends ActionDefinition<registerContractorUei.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerContractorUei';
    description: 'Creates or updates a contractor registration record with a SAM.gov Unique Entity ID and evaluates initial compliance flags.';
    displayName: 'Register Contractor UEI';
    modifiedEntities: {
      ContractorRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: registerContractorUei.ParamsDefinition;
    rid: 'ri.action.register-contractor-uei';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-contractor-uei';

    signatures: registerContractorUei.Signatures;
  };
  apiName: 'registerContractorUei';
  type: 'action';
  unsanitizedApiName: 'register-contractor-uei';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerContractorUei: registerContractorUei = {
  apiName: 'registerContractorUei',
  type: 'action',
  unsanitizedApiName: 'register-contractor-uei',
  osdkMetadata: $osdkMetadata,
};
