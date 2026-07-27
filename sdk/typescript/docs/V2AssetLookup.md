# V2AssetLookup


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**blockchain** | [**V2Blockchain**](V2Blockchain.md) |  | [default to undefined]
**contract** | **string** | Contract address. Omit or leave empty to address the blockchain native asset. | [optional] [default to undefined]
**symbol** | **string** | Asset symbol, e.g. USDC. | [default to undefined]
**decimals** | **number** | Asset decimals. Values outside 0..36 are isolated to NOT_FOUND by the internal resolver. | [optional] [default to undefined]

## Example

```typescript
import { V2AssetLookup } from '@palisade-inc/typescript-sdk';

const instance: V2AssetLookup = {
    blockchain,
    contract,
    symbol,
    decimals,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
