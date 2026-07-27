# V2NativeOwnershipSnapshot


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**assetId** | **string** | Registry asset ID for the native asset on the requested blockchain. | [optional] [readonly] [default to undefined]
**customerOwnedQuantity** | **string** | Total customer-owned native quantity before subtracting customer-frozen amounts. | [optional] [readonly] [default to undefined]
**customerFrozenQuantity** | **string** | Customer-owned native quantity reserved for in-flight transactions. | [optional] [readonly] [default to undefined]
**customerSpendableQuantity** | **string** | Customer-owned native quantity available for sweep decisions after subtracting frozen amounts. | [optional] [readonly] [default to undefined]
**palisadeFeeCreditQuantity** | **string** | Service-owned native fee credit held in the wallet for network fee funding. | [optional] [readonly] [default to undefined]
**consumedFeeQuantity** | **string** | Cumulative service-owned fee credit consumed by network fees in the current ledger epoch. | [optional] [readonly] [default to undefined]
**chainReserveQuantity** | **string** | Chain-specific reserve quantity that must remain on-chain. | [optional] [readonly] [default to undefined]
**onChainQuantity** | **string** | Current on-chain native quantity tracked for this wallet and native asset. | [optional] [readonly] [default to undefined]
**ownershipTotalQuantity** | **string** | Service-computed total ownership quantity still expected to be present on-chain. | [optional] [readonly] [default to undefined]
**discrepancyQuantity** | **string** | Service-computed difference between on-chain quantity and ownership total quantity. | [optional] [readonly] [default to undefined]
**reconciled** | **boolean** | Whether discrepancy_quantity is numerically zero after decimal normalization. | [optional] [readonly] [default to undefined]
**snapshotId** | **string** | Opaque identifier for this assembled ownership and on-chain snapshot. | [optional] [readonly] [default to undefined]
**ledgerEpochId** | **string** | Opaque identifier for the ledger epoch used by cumulative fields. | [optional] [readonly] [default to undefined]
**ledgerStartedAt** | **string** | Start time of the ledger epoch used by cumulative fields. | [optional] [readonly] [default to undefined]
**ledgerEpochSequence** | **number** | Monotonically increasing ledger epoch sequence for the request tuple. | [optional] [readonly] [default to undefined]

## Example

```typescript
import { V2NativeOwnershipSnapshot } from '@palisade-inc/typescript-sdk';

const instance: V2NativeOwnershipSnapshot = {
    assetId,
    customerOwnedQuantity,
    customerFrozenQuantity,
    customerSpendableQuantity,
    palisadeFeeCreditQuantity,
    consumedFeeQuantity,
    chainReserveQuantity,
    onChainQuantity,
    ownershipTotalQuantity,
    discrepancyQuantity,
    reconciled,
    snapshotId,
    ledgerEpochId,
    ledgerStartedAt,
    ledgerEpochSequence,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
