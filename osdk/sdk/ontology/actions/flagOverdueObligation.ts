import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagOverdueObligation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadline: {
      displayName: 'Deadline';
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
    isOverdue: {
      displayName: 'IsOverdue';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    obligationDescription: {
      displayName: 'ObligationDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    severity: {
      displayName: 'Severity';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    status: {
      displayName: 'Status';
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
   * Marks a compliance obligation as overdue when its deadline has passed without fulfillment, escalating severity if needed.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadline: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOverdue?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly obligationDescription: ActionParam.PrimitiveType<'string'>;

    readonly severity?: ActionParam.PrimitiveType<'string'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a compliance obligation as overdue when its deadline has passed without fulfillment, escalating severity if needed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagOverdueObligation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagOverdueObligation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a compliance obligation as overdue when its deadline has passed without fulfillment, escalating severity if needed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} deadline
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOverdue]
 * @param {ActionParam.PrimitiveType<"string">} obligationDescription
 * @param {ActionParam.PrimitiveType<"string">} [severity]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagOverdueObligation extends ActionDefinition<flagOverdueObligation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagOverdueObligation';
    description: 'Marks a compliance obligation as overdue when its deadline has passed without fulfillment, escalating severity if needed.';
    displayName: 'Flag Overdue Obligation';
    modifiedEntities: {
      ComplianceObligation: {
        created: true;
        modified: false;
      };
    };
    parameters: flagOverdueObligation.ParamsDefinition;
    rid: 'ri.action.flag-overdue-obligation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-overdue-obligation';

    signatures: flagOverdueObligation.Signatures;
  };
  apiName: 'flagOverdueObligation';
  type: 'action';
  unsanitizedApiName: 'flag-overdue-obligation';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagOverdueObligation: flagOverdueObligation = {
  apiName: 'flagOverdueObligation',
  type: 'action',
  unsanitizedApiName: 'flag-overdue-obligation',
  osdkMetadata: $osdkMetadata,
};
