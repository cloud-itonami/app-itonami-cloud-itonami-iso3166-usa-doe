import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyCitationAgainstEcfr {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cfrChapter: {
      displayName: 'CfrChapter';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cfrPart: {
      displayName: 'CfrPart';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cfrTitle: {
      displayName: 'CfrTitle';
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
    ecfrUrl: {
      displayName: 'EcfrUrl';
      multiplicity: false;
      nullable: true;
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
    regulationName: {
      displayName: 'RegulationName';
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
    verificationDate: {
      displayName: 'VerificationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Triggers an automated check of a regulation citation against the official eCFR versioner API and records the result as a CitationVerification event.
   */
  export interface Params {
    readonly cfrChapter: ActionParam.PrimitiveType<'string'>;

    readonly cfrPart: ActionParam.PrimitiveType<'string'>;

    readonly cfrTitle: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly ecfrUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly regulationName?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationDate?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers an automated check of a regulation citation against the official eCFR versioner API and records the result as a CitationVerification event.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyCitationAgainstEcfr.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyCitationAgainstEcfr.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers an automated check of a regulation citation against the official eCFR versioner API and records the result as a CitationVerification event.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cfrChapter
 * @param {ActionParam.PrimitiveType<"string">} cfrPart
 * @param {ActionParam.PrimitiveType<"string">} cfrTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [ecfrUrl]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [regulationName]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verificationDate]
 */
export interface verifyCitationAgainstEcfr extends ActionDefinition<verifyCitationAgainstEcfr.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyCitationAgainstEcfr';
    description: 'Triggers an automated check of a regulation citation against the official eCFR versioner API and records the result as a CitationVerification event.';
    displayName: 'Verify Citation Against eCFR';
    modifiedEntities: {
      RegulationCitation: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyCitationAgainstEcfr.ParamsDefinition;
    rid: 'ri.action.verify-citation-against-ecfr';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-citation-against-ecfr';

    signatures: verifyCitationAgainstEcfr.Signatures;
  };
  apiName: 'verifyCitationAgainstEcfr';
  type: 'action';
  unsanitizedApiName: 'verify-citation-against-ecfr';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyCitationAgainstEcfr: verifyCitationAgainstEcfr = {
  apiName: 'verifyCitationAgainstEcfr',
  type: 'action',
  unsanitizedApiName: 'verify-citation-against-ecfr',
  osdkMetadata: $osdkMetadata,
};
