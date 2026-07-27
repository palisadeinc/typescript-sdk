# V2WalletLimitFilter


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**vaultId** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**walletId** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**assetSymbol** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**blockchain** | [**V2BlockchainFilter**](V2BlockchainFilter.md) |  | [optional] [default to undefined]
**limitType** | [**V2LimitType**](V2LimitType.md) |  | [optional] [default to undefined]
**status** | [**V2WalletLimitStatus**](V2WalletLimitStatus.md) |  | [optional] [default to undefined]
**active** | [**V2BoolFilter**](V2BoolFilter.md) |  | [optional] [default to undefined]
**createdAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]
**updatedAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]

## Example

```typescript
import { V2WalletLimitFilter } from '@palisade-inc/typescript-sdk';

const instance: V2WalletLimitFilter = {
    id,
    vaultId,
    walletId,
    assetSymbol,
    blockchain,
    limitType,
    status,
    active,
    createdAt,
    updatedAt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
