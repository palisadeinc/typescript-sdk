# V2EstimateTransferFeeRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**blockchain** | [**V2Blockchain**](V2Blockchain.md) |  | [default to undefined]
**contract** | **string** | The contract/issuing address | [optional] [default to undefined]
**symbol** | **string** | The asset symbol | [default to undefined]
**originAddress** | **string** | The origin address | [default to undefined]
**destinationAddress** | **string** | Optional destination address. When provided, allows for more accurate fee estimation on chains where transfer costs vary based on recipient state (e.g., TRON, Solana). | [optional] [default to undefined]

## Example

```typescript
import { V2EstimateTransferFeeRequest } from '@palisade-inc/typescript-sdk';

const instance: V2EstimateTransferFeeRequest = {
    blockchain,
    contract,
    symbol,
    originAddress,
    destinationAddress,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
