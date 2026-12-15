import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateFeedSource {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetClassCoverage: {
      displayName: 'AssetClassCoverage';
      multiplicity: false;
      nullable: true;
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    licenseExpiry: {
      displayName: 'LicenseExpiry';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceName: {
      displayName: 'SourceName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceType: {
      displayName: 'SourceType';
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
   * Sets isActive=false on the feed source, removing it from the aggregation pipeline. Triggers an audit ledger entry with rationale.
   */
  export interface Params {
    readonly assetClassCoverage?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly licenseExpiry?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceName: ActionParam.PrimitiveType<'string'>;

    readonly sourceType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isActive=false on the feed source, removing it from the aggregation pipeline. Triggers an audit ledger entry with rationale.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateFeedSource.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateFeedSource.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets isActive=false on the feed source, removing it from the aggregation pipeline. Triggers an audit ledger entry with rationale.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assetClassCoverage]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [licenseExpiry]
 * @param {ActionParam.PrimitiveType<"string">} sourceName
 * @param {ActionParam.PrimitiveType<"string">} sourceType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateFeedSource extends ActionDefinition<deactivateFeedSource.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateFeedSource';
    description: 'Sets isActive=false on the feed source, removing it from the aggregation pipeline. Triggers an audit ledger entry with rationale.';
    displayName: 'Deactivate Feed Source';
    modifiedEntities: {
      DataFeedSource: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateFeedSource.ParamsDefinition;
    rid: 'ri.action.deactivate-feed-source';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-feed-source';

    signatures: deactivateFeedSource.Signatures;
  };
  apiName: 'deactivateFeedSource';
  type: 'action';
  unsanitizedApiName: 'deactivate-feed-source';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateFeedSource: deactivateFeedSource = {
  apiName: 'deactivateFeedSource',
  type: 'action',
  unsanitizedApiName: 'deactivate-feed-source',
  osdkMetadata: $osdkMetadata,
};
