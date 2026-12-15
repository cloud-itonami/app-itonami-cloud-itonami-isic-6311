import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateDisclosureContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allowedAssetClasses: {
      displayName: 'AllowedAssetClasses';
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
    disclosureLevel: {
      displayName: 'DisclosureLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    effectiveFrom: {
      displayName: 'EffectiveFrom';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    effectiveTo: {
      displayName: 'EffectiveTo';
      multiplicity: false;
      nullable: true;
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
      nullable: true;
      type: 'boolean';
    };
    subscriberTier: {
      displayName: 'SubscriberTier';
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
   * Sets isActive=true on the contract after verifying that the subscriber tier and allowed asset classes are consistent with the operator's feed licenses.
   */
  export interface Params {
    readonly allowedAssetClasses: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosureLevel: ActionParam.PrimitiveType<'string'>;

    readonly effectiveFrom?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly effectiveTo?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly subscriberTier: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isActive=true on the contract after verifying that the subscriber tier and allowed asset classes are consistent with the operator's feed licenses.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateDisclosureContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateDisclosureContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets isActive=true on the contract after verifying that the subscriber tier and allowed asset classes are consistent with the operator's feed licenses.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} allowedAssetClasses
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} disclosureLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveFrom]
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveTo]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} subscriberTier
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateDisclosureContract extends ActionDefinition<activateDisclosureContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateDisclosureContract';
    description: "Sets isActive=true on the contract after verifying that the subscriber tier and allowed asset classes are consistent with the operator's feed licenses.";
    displayName: 'Activate Disclosure Contract';
    modifiedEntities: {
      DisclosureContract: {
        created: true;
        modified: false;
      };
    };
    parameters: activateDisclosureContract.ParamsDefinition;
    rid: 'ri.action.activate-disclosure-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-disclosure-contract';

    signatures: activateDisclosureContract.Signatures;
  };
  apiName: 'activateDisclosureContract';
  type: 'action';
  unsanitizedApiName: 'activate-disclosure-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateDisclosureContract: activateDisclosureContract = {
  apiName: 'activateDisclosureContract',
  type: 'action',
  unsanitizedApiName: 'activate-disclosure-contract',
  osdkMetadata: $osdkMetadata,
};
