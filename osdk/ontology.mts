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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6311 under ADR-2608130100 and ADR-0093.",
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

export const objMarketDataInstrument = defineObject({
  apiName: "MarketDataInstrument",
  displayName: "Market Data Instrument",
  pluralDisplayName: "Market Data Instruments",
  description: "A tradable financial instrument tracked across asset classes (equity, FX, commodity, crypto, real-estate index) with lifecycle state and confidence-floor metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tickerSymbol: str(),
    assetClass: str(),
    isHalted: bool(),
    confidenceFloor: dbl(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDataFeedSource = defineObject({
  apiName: "DataFeedSource",
  displayName: "Data Feed Source",
  pluralDisplayName: "Data Feed Sources",
  description: "An upstream data provider or venue (licensed operator feed, exchange public API, or on-chain protocol) that supplies raw price/quote data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceName: str(),
    sourceType: str(),
    isActive: bool(),
    licenseExpiry: ts(),
    assetClassCoverage: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQuoteRecord = defineObject({
  apiName: "QuoteRecord",
  displayName: "Quote Record",
  pluralDisplayName: "Quote Records",
  description: "A single aggregated price/quote observation for an instrument, produced by the cross-venue median or licensed-feed pipeline, with provenance and confidence scoring.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    instrumentId: str(),
    bidPrice: dbl(),
    askPrice: dbl(),
    lastPrice: dbl(),
    confidenceScore: dbl(),
    sourceCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisclosureContract = defineObject({
  apiName: "DisclosureContract",
  displayName: "Disclosure Contract",
  pluralDisplayName: "Disclosure Contracts",
  description: "A tiered subscription agreement governing which instruments and disclosure levels a subscriber may receive, including license compliance checks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subscriberTier: str(),
    allowedAssetClasses: str(),
    disclosureLevel: str(),
    isActive: bool(),
    effectiveFrom: ts(),
    effectiveTo: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable record of a governance decision, data correction, or policy check outcome in the market-data pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorIdentity: str(),
    decisionOutcome: str(),
    rationale: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorrectionRequest = defineObject({
  apiName: "CorrectionRequest",
  displayName: "Correction Request",
  pluralDisplayName: "Correction Requests",
  description: "A request to correct or retract a published quote record, which must always be escalated to a human operator and never auto-resolved.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetQuoteId: str(),
    requestedBy: str(),
    reason: str(),
    status: str(),
    submittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkInstrumentHasQuotes = defineLink({
  apiName: "instrumentHasQuotes",
  one: {
    object: objMarketDataInstrument,
    metadata: {
      apiName: "quotes",
      displayName: "quotes",
      pluralDisplayName: "quotes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQuoteRecord,
    metadata: {
      apiName: "instrument",
      displayName: "instrument",
      pluralDisplayName: "instrument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFeedSourceSuppliesInstrument = defineLink({
  apiName: "feedSourceSuppliesInstrument",
  one: {
    object: objDataFeedSource,
    metadata: {
      apiName: "suppliedInstruments",
      displayName: "suppliedInstruments",
      pluralDisplayName: "suppliedInstruments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketDataInstrument,
    metadata: {
      apiName: "supplyingSource",
      displayName: "supplyingSource",
      pluralDisplayName: "supplyingSource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDisclosureContractCoversInstrument = defineLink({
  apiName: "disclosureContractCoversInstrument",
  one: {
    object: objDisclosureContract,
    metadata: {
      apiName: "coveredInstruments",
      displayName: "coveredInstruments",
      pluralDisplayName: "coveredInstruments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketDataInstrument,
    metadata: {
      apiName: "coveringContract",
      displayName: "coveringContract",
      pluralDisplayName: "coveringContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkQuoteRecordHasAuditEntry = defineLink({
  apiName: "quoteRecordHasAuditEntry",
  one: {
    object: objQuoteRecord,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditedQuote",
      displayName: "auditedQuote",
      pluralDisplayName: "auditedQuote",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCorrectionRequestTargetsQuote = defineLink({
  apiName: "correctionRequestTargetsQuote",
  one: {
    object: objCorrectionRequest,
    metadata: {
      apiName: "corrections",
      displayName: "corrections",
      pluralDisplayName: "corrections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQuoteRecord,
    metadata: {
      apiName: "correctedQuote",
      displayName: "correctedQuote",
      pluralDisplayName: "correctedQuote",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishAggregatedQuote = defineCreateObjectAction({
  objectType: objQuoteRecord,
  apiName: "publish-aggregated-quote",
  displayName: "Publish Aggregated Quote",
  description: "Creates a new QuoteRecord by running the seven-check governor pipeline (rbac, tolerance-gate, source-provenance-gate, licensed-disclosure, confidence-floor, halted-instrument-gate,",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    instrumentId: reqStr(),
    bidPrice: reqDbl(),
    askPrice: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHaltInstrument = defineCreateObjectAction({
  objectType: objMarketDataInstrument,
  apiName: "halt-instrument",
  displayName: "Halt Instrument",
  description: "Sets isHalted=true on the target instrument, blocking all new quote publication until manually cleared. Always escalates regardless of confidence score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tickerSymbol: reqStr(),
    assetClass: reqStr(),
    isHalted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitCorrectionRequest = defineCreateObjectAction({
  objectType: objCorrectionRequest,
  apiName: "submit-correction-request",
  displayName: "Submit Correction Request",
  description: "Creates a CorrectionRequest linked to a QuoteRecord. This action always sets status to 'escalated' — correction requests are never auto-resolved per policy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetQuoteId: reqStr(),
    requestedBy: reqStr(),
    reason: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateDisclosureContract = defineCreateObjectAction({
  objectType: objDisclosureContract,
  apiName: "activate-disclosure-contract",
  displayName: "Activate Disclosure Contract",
  description: "Sets isActive=true on the contract after verifying that the subscriber tier and allowed asset classes are consistent with the operator's feed licenses.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subscriberTier: reqStr(),
    allowedAssetClasses: reqStr(),
    disclosureLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateFeedSource = defineCreateObjectAction({
  objectType: objDataFeedSource,
  apiName: "deactivate-feed-source",
  displayName: "Deactivate Feed Source",
  description: "Sets isActive=false on the feed source, removing it from the aggregation pipeline. Triggers an audit ledger entry with rationale.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceName: reqStr(),
    sourceType: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
