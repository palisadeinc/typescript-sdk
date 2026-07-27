# V2CreateAssetRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**blockchain** | [**V2Blockchain**](V2Blockchain.md) |  | [default to undefined]
**standard** | [**V2Standard**](V2Standard.md) |  | [default to undefined]
**symbol** | **string** | Asset symbol | [default to undefined]
**name** | **string** | Human-readable asset name | [optional] [default to undefined]
**decimals** | **number** | Asset decimal places | [optional] [default to undefined]
**contract** | **string** | Token contract address. Omit for native assets. | [optional] [default to undefined]
**coingeckoId** | **string** | Optional CoinGecko ID used for pricing | [optional] [default to undefined]

## Example

```typescript
import { V2CreateAssetRequest } from '@palisade-inc/typescript-sdk';

const instance: V2CreateAssetRequest = {
    blockchain,
    standard,
    symbol,
    name,
    decimals,
    contract,
    coingeckoId,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
