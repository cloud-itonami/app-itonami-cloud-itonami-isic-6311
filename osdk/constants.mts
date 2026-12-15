export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6311" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-631-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.marketdataaggregationhosting" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6311" as const;
export const ONTOLOGY_DISPLAY_NAME = "Multi-Asset Market Data Aggregation & Hosting" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.4 6311 — collecting, holding, and serving multi-asset market-data feeds across equities, FX, commodities, crypto, and real-estate indices under tiered disclosure contracts." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/market-data-aggregation-hosting-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketDataInstrument": "entityId",
  "DataFeedSource": "entityId",
  "QuoteRecord": "entityId",
  "DisclosureContract": "entityId",
  "AuditLedgerEntry": "entityId",
  "CorrectionRequest": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-aggregated-quote": {
    "objectType": "QuoteRecord",
    "primaryKey": "entityId"
  },
  "halt-instrument": {
    "objectType": "MarketDataInstrument",
    "primaryKey": "entityId"
  },
  "submit-correction-request": {
    "objectType": "CorrectionRequest",
    "primaryKey": "entityId"
  },
  "activate-disclosure-contract": {
    "objectType": "DisclosureContract",
    "primaryKey": "entityId"
  },
  "deactivate-feed-source": {
    "objectType": "DataFeedSource",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
