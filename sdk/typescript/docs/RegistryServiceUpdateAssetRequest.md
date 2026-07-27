# RegistryServiceUpdateAssetRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **string** | Human-readable asset name | [optional] [default to undefined]
**decimals** | **number** | Asset decimal places | [optional] [default to undefined]
**coingeckoId** | **string** | Optional CoinGecko ID used for pricing | [optional] [default to undefined]

## Example

```typescript
import { RegistryServiceUpdateAssetRequest } from '@palisade-inc/typescript-sdk';

const instance: RegistryServiceUpdateAssetRequest = {
    name,
    decimals,
    coingeckoId,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
