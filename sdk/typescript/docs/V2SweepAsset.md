# V2SweepAsset


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**contract** | **string** | The contract or issuing address. Omit for BTC native sweep assets. | [optional] [default to undefined]
**symbol** | **string** | The asset symbol | [default to undefined]
**minimumSweepQty** | **string** | The minimum sweep qty | [default to undefined]

## Example

```typescript
import { V2SweepAsset } from '@palisade-inc/typescript-sdk';

const instance: V2SweepAsset = {
    contract,
    symbol,
    minimumSweepQty,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
