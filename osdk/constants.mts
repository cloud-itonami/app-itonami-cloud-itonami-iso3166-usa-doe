export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-doe" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.usadoeprocurementcompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166UsaDoe" as const;
export const ONTOLOGY_DISPLAY_NAME = "DOE Energy-Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating Department of Energy agency-level procurement regulations, contractor registration, and energy-sector security compliance obligations under ISO 3166 USA-DOE taxonomy." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/usa-doe-procurement-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulationCitation": "entityId",
  "ContractorRegistration": "entityId",
  "EnergySecurityClause": "entityId",
  "ComplianceObligation": "entityId",
  "CitationVerification": "entityId",
  "CountryCoordinatorLink": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-citation-against-ecfr": {
    "objectType": "RegulationCitation",
    "primaryKey": "entityId"
  },
  "register-contractor-uei": {
    "objectType": "ContractorRegistration",
    "primaryKey": "entityId"
  },
  "flag-overdue-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  },
  "sync-country-coordinator": {
    "objectType": "CountryCoordinatorLink",
    "primaryKey": "entityId"
  },
  "classify-security-clause": {
    "objectType": "EnergySecurityClause",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
