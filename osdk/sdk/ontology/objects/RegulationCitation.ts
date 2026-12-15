import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComplianceObligation } from './ComplianceObligation.js';
import type { EnergySecurityClause } from './EnergySecurityClause.js';
import type { CitationVerification } from './CitationVerification.js';
import type { CountryCoordinatorLink } from './CountryCoordinatorLink.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RegulationCitation {
  export type PropertyKeys =
    | 'cfrChapter'
    | 'cfrPart'
    | 'cfrTitle'
    | 'createdAt'
    | 'ecfrUrl'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'regulationName'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationDate';

  export interface Links {
    readonly coordinatorLink: $SingleLinkAccessor<CountryCoordinatorLink>;
    readonly derivedClause: $SingleLinkAccessor<EnergySecurityClause>;
    readonly obligations: ComplianceObligation.ObjectSet;
    readonly verificationEvents: CitationVerification.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CfrChapter'
     */
    readonly cfrChapter: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CfrPart'
     */
    readonly cfrPart: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CfrTitle'
     */
    readonly cfrTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EcfrUrl'
     */
    readonly ecfrUrl: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegulationName'
     */
    readonly regulationName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerificationDate'
     */
    readonly verificationDate: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RegulationCitation, RegulationCitation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulationCitation.Props = keyof RegulationCitation.Props,
  > = $Osdk.Instance<RegulationCitation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulationCitation.Props = keyof RegulationCitation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegulationCitation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegulationCitation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegulationCitation.ObjectSet;
    props: RegulationCitation.Props;
    linksType: RegulationCitation.Links;
    strictProps: RegulationCitation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RegulationCitation';
    description: 'A single DOE agency-level regulation or CFR part cited in the statute facts catalog, verified against the official eCFR versioner API.';
    displayName: 'Regulation Citation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      coordinatorLink: $ObjectMetadata.Link<CountryCoordinatorLink, false>;
      derivedClause: $ObjectMetadata.Link<EnergySecurityClause, false>;
      obligations: $ObjectMetadata.Link<ComplianceObligation, true>;
      verificationEvents: $ObjectMetadata.Link<CitationVerification, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CfrChapter'
       */
      cfrChapter: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CfrPart'
       */
      cfrPart: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CfrTitle'
       */
      cfrTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EcfrUrl'
       */
      ecfrUrl: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegulationName'
       */
      regulationName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerificationDate'
       */
      verificationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.RegulationCitation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegulationCitation = {
  type: 'object',
  apiName: 'RegulationCitation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegulationCitation',
  },
} satisfies RegulationCitation & { internalDoNotUseMetadata: { rid: string } } as RegulationCitation;
