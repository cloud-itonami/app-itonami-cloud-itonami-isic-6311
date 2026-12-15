import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace haltInstrument {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetClass: {
      displayName: 'AssetClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceFloor: {
      displayName: 'ConfidenceFloor';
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
    isHalted: {
      displayName: 'IsHalted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    tickerSymbol: {
      displayName: 'TickerSymbol';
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
   * Sets isHalted=true on the target instrument, blocking all new quote publication until manually cleared. Always escalates regardless of confidence score.
   */
  export interface Params {
    readonly assetClass: ActionParam.PrimitiveType<'string'>;

    readonly confidenceFloor?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHalted: ActionParam.PrimitiveType<'boolean'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly tickerSymbol: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isHalted=true on the target instrument, blocking all new quote publication until manually cleared. Always escalates regardless of confidence score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: haltInstrument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<haltInstrument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets isHalted=true on the target instrument, blocking all new quote publication until manually cleared. Always escalates regardless of confidence score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetClass
 * @param {ActionParam.PrimitiveType<"double">} [confidenceFloor]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isHalted
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} tickerSymbol
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface haltInstrument extends ActionDefinition<haltInstrument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'haltInstrument';
    description: 'Sets isHalted=true on the target instrument, blocking all new quote publication until manually cleared. Always escalates regardless of confidence score.';
    displayName: 'Halt Instrument';
    modifiedEntities: {
      MarketDataInstrument: {
        created: true;
        modified: false;
      };
    };
    parameters: haltInstrument.ParamsDefinition;
    rid: 'ri.action.halt-instrument';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'halt-instrument';

    signatures: haltInstrument.Signatures;
  };
  apiName: 'haltInstrument';
  type: 'action';
  unsanitizedApiName: 'halt-instrument';
  osdkMetadata: typeof $osdkMetadata;
}

export const haltInstrument: haltInstrument = {
  apiName: 'haltInstrument',
  type: 'action',
  unsanitizedApiName: 'halt-instrument',
  osdkMetadata: $osdkMetadata,
};
