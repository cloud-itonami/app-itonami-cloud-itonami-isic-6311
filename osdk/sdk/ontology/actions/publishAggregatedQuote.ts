import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishAggregatedQuote {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    askPrice: {
      displayName: 'AskPrice';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    bidPrice: {
      displayName: 'BidPrice';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    instrumentId: {
      displayName: 'InstrumentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastPrice: {
      displayName: 'LastPrice';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    sourceCount: {
      displayName: 'SourceCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Creates a new QuoteRecord by running the seven-check governor pipeline (rbac, tolerance-gate, source-provenance-gate, licensed-disclosure, confidence-floor, halted-instrument-gate,
   */
  export interface Params {
    readonly askPrice: ActionParam.PrimitiveType<'double'>;

    readonly bidPrice: ActionParam.PrimitiveType<'double'>;

    readonly confidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly instrumentId: ActionParam.PrimitiveType<'string'>;

    readonly lastPrice?: ActionParam.PrimitiveType<'double'> | null;

    readonly sourceCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new QuoteRecord by running the seven-check governor pipeline (rbac, tolerance-gate, source-provenance-gate, licensed-disclosure, confidence-floor, halted-instrument-gate,
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishAggregatedQuote.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishAggregatedQuote.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new QuoteRecord by running the seven-check governor pipeline (rbac, tolerance-gate, source-provenance-gate, licensed-disclosure, confidence-floor, halted-instrument-gate,
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} askPrice
 * @param {ActionParam.PrimitiveType<"double">} bidPrice
 * @param {ActionParam.PrimitiveType<"double">} [confidenceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} instrumentId
 * @param {ActionParam.PrimitiveType<"double">} [lastPrice]
 * @param {ActionParam.PrimitiveType<"integer">} [sourceCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishAggregatedQuote extends ActionDefinition<publishAggregatedQuote.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishAggregatedQuote';
    description: 'Creates a new QuoteRecord by running the seven-check governor pipeline (rbac, tolerance-gate, source-provenance-gate, licensed-disclosure, confidence-floor, halted-instrument-gate,';
    displayName: 'Publish Aggregated Quote';
    modifiedEntities: {
      QuoteRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: publishAggregatedQuote.ParamsDefinition;
    rid: 'ri.action.publish-aggregated-quote';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-aggregated-quote';

    signatures: publishAggregatedQuote.Signatures;
  };
  apiName: 'publishAggregatedQuote';
  type: 'action';
  unsanitizedApiName: 'publish-aggregated-quote';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishAggregatedQuote: publishAggregatedQuote = {
  apiName: 'publishAggregatedQuote',
  type: 'action',
  unsanitizedApiName: 'publish-aggregated-quote',
  osdkMetadata: $osdkMetadata,
};
