import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-doe under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRegulationCitation = defineObject({
  apiName: "RegulationCitation",
  displayName: "Regulation Citation",
  pluralDisplayName: "Regulation Citations",
  description: "A single DOE agency-level regulation or CFR part cited in the statute facts catalog, verified against the official eCFR versioner API.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cfrTitle: str(),
    cfrChapter: str(),
    cfrPart: str(),
    regulationName: str(),
    ecfrUrl: str(),
    verificationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContractorRegistration = defineObject({
  apiName: "ContractorRegistration",
  displayName: "Contractor Registration",
  pluralDisplayName: "Contractor Registrations",
  description: "A record tracking a vendor's registration status with DOE and SAM systems for federal procurement eligibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    uniqueEntityId: str(),
    registrationStatus: str(),
    registrationDate: ts(),
    expirationDate: ts(),
    samSubpart411Compliant: bool(),
    dearCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnergySecurityClause = defineObject({
  apiName: "EnergySecurityClause",
  displayName: "Energy Security Clause",
  pluralDisplayName: "Energy Security Clauses",
  description: "A DOE-specific security clause or requirement from 10 CFR parts 707, 824, or 851 applicable to energy-sector contracts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    clauseCode: str(),
    sourcePart: str(),
    securityLevel: str(),
    appliesToContractType: str(),
    isMandatory: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific compliance obligation derived from one or more regulation citations, tracked against a contractor registration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationDescription: str(),
    deadline: ts(),
    status: str(),
    severity: str(),
    isOverdue: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitationVerification = defineObject({
  apiName: "CitationVerification",
  displayName: "Citation Verification",
  pluralDisplayName: "Citation Verifications",
  description: "A verification event confirming that a regulation citation matches the current eCFR content via the versioner API.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verificationTimestamp: ts(),
    ecfrVersionerResponse: str(),
    matchStatus: str(),
    verifiedBy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCountryCoordinatorLink = defineObject({
  apiName: "CountryCoordinatorLink",
  displayName: "Country Coordinator Link",
  pluralDisplayName: "Country Coordinator Links",
  description: "A reference to the parent country coordinator (cloud-itonami-iso3166-usa) for government-wide U.S. statutes not duplicated at the agency level.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    coordinatorSlug: str(),
    iso3166Code: str(),
    compositionStatus: str(),
    lastSynced: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRegulationCitesObligation = defineLink({
  apiName: "regulationCitesObligation",
  one: {
    object: objRegulationCitation,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "sourceCitation",
      displayName: "sourceCitation",
      pluralDisplayName: "sourceCitation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractorSubjectToObligation = defineLink({
  apiName: "contractorSubjectToObligation",
  one: {
    object: objContractorRegistration,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "subjectRegistration",
      displayName: "subjectRegistration",
      pluralDisplayName: "subjectRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSecurityClauseDerivedFromCitation = defineLink({
  apiName: "securityClauseDerivedFromCitation",
  one: {
    object: objEnergySecurityClause,
    metadata: {
      apiName: "sourceCitations",
      displayName: "sourceCitations",
      pluralDisplayName: "sourceCitations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulationCitation,
    metadata: {
      apiName: "derivedClause",
      displayName: "derivedClause",
      pluralDisplayName: "derivedClause",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCitationVerifiedBy = defineLink({
  apiName: "citationVerifiedBy",
  one: {
    object: objRegulationCitation,
    metadata: {
      apiName: "verificationEvents",
      displayName: "verificationEvents",
      pluralDisplayName: "verificationEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCitationVerification,
    metadata: {
      apiName: "verifiedCitation",
      displayName: "verifiedCitation",
      pluralDisplayName: "verifiedCitation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoordinatorComposesWithLeaf = defineLink({
  apiName: "coordinatorComposesWithLeaf",
  one: {
    object: objCountryCoordinatorLink,
    metadata: {
      apiName: "leafCitations",
      displayName: "leafCitations",
      pluralDisplayName: "leafCitations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulationCitation,
    metadata: {
      apiName: "coordinatorLink",
      displayName: "coordinatorLink",
      pluralDisplayName: "coordinatorLink",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyCitationAgainstEcfr = defineCreateObjectAction({
  objectType: objRegulationCitation,
  apiName: "verify-citation-against-ecfr",
  displayName: "Verify Citation Against eCFR",
  description: "Triggers an automated check of a regulation citation against the official eCFR versioner API and records the result as a CitationVerification event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cfrTitle: reqStr(),
    cfrChapter: reqStr(),
    cfrPart: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterContractorUei = defineCreateObjectAction({
  objectType: objContractorRegistration,
  apiName: "register-contractor-uei",
  displayName: "Register Contractor UEI",
  description: "Creates or updates a contractor registration record with a SAM.gov Unique Entity ID and evaluates initial compliance flags.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    uniqueEntityId: reqStr(),
    registrationStatus: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagOverdueObligation = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "flag-overdue-obligation",
  displayName: "Flag Overdue Obligation",
  description: "Marks a compliance obligation as overdue when its deadline has passed without fulfillment, escalating severity if needed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationDescription: reqStr(),
    deadline: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncCountryCoordinator = defineCreateObjectAction({
  objectType: objCountryCoordinatorLink,
  apiName: "sync-country-coordinator",
  displayName: "Sync Country Coordinator",
  description: "Initiates a composition check between the DOE agency-level catalog and the parent USA country coordinator to confirm no duplicate or conflicting statutes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    coordinatorSlug: reqStr(),
    iso3166Code: reqStr(),
    compositionStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifySecurityClause = defineCreateObjectAction({
  objectType: objEnergySecurityClause,
  apiName: "classify-security-clause",
  displayName: "Classify Security Clause",
  description: "Assigns or updates the security level and contract-type applicability for an energy-sector security clause based on its source 10 CFR part.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    clauseCode: reqStr(),
    sourcePart: reqStr(),
    securityLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
