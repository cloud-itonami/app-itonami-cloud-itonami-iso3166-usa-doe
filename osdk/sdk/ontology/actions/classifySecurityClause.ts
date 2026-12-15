import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifySecurityClause {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appliesToContractType: {
      displayName: 'AppliesToContractType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    clauseCode: {
      displayName: 'ClauseCode';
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
    isMandatory: {
      displayName: 'IsMandatory';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    securityLevel: {
      displayName: 'SecurityLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourcePart: {
      displayName: 'SourcePart';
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
   * Assigns or updates the security level and contract-type applicability for an energy-sector security clause based on its source 10 CFR part.
   */
  export interface Params {
    readonly appliesToContractType?: ActionParam.PrimitiveType<'string'> | null;

    readonly clauseCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMandatory?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly securityLevel: ActionParam.PrimitiveType<'string'>;

    readonly sourcePart: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns or updates the security level and contract-type applicability for an energy-sector security clause based on its source 10 CFR part.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifySecurityClause.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifySecurityClause.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns or updates the security level and contract-type applicability for an energy-sector security clause based on its source 10 CFR part.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [appliesToContractType]
 * @param {ActionParam.PrimitiveType<"string">} clauseCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMandatory]
 * @param {ActionParam.PrimitiveType<"string">} securityLevel
 * @param {ActionParam.PrimitiveType<"string">} sourcePart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifySecurityClause extends ActionDefinition<classifySecurityClause.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifySecurityClause';
    description: 'Assigns or updates the security level and contract-type applicability for an energy-sector security clause based on its source 10 CFR part.';
    displayName: 'Classify Security Clause';
    modifiedEntities: {
      EnergySecurityClause: {
        created: true;
        modified: false;
      };
    };
    parameters: classifySecurityClause.ParamsDefinition;
    rid: 'ri.action.classify-security-clause';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-security-clause';

    signatures: classifySecurityClause.Signatures;
  };
  apiName: 'classifySecurityClause';
  type: 'action';
  unsanitizedApiName: 'classify-security-clause';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifySecurityClause: classifySecurityClause = {
  apiName: 'classifySecurityClause',
  type: 'action',
  unsanitizedApiName: 'classify-security-clause',
  osdkMetadata: $osdkMetadata,
};
