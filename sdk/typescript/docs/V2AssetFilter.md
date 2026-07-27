# V2AssetFilter


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**symbol** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**name** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**blockchain** | [**V2BlockchainFilter**](V2BlockchainFilter.md) |  | [optional] [default to undefined]
**standard** | [**V2AssetStandardFilter**](V2AssetStandardFilter.md) |  | [optional] [default to undefined]
**contract** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**source** | [**V2AssetSourceFilter**](V2AssetSourceFilter.md) |  | [optional] [default to undefined]
**enabled** | [**V2BoolFilter**](V2BoolFilter.md) |  | [optional] [default to undefined]
**vetted** | [**V2BoolFilter**](V2BoolFilter.md) |  | [optional] [default to undefined]
**createdAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]
**updatedAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]
**coingeckoId** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]

## Example

```typescript
import { V2AssetFilter } from '@palisade-inc/typescript-sdk';

const instance: V2AssetFilter = {
    id,
    symbol,
    name,
    blockchain,
    standard,
    contract,
    source,
    enabled,
    vetted,
    createdAt,
    updatedAt,
    coingeckoId,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
