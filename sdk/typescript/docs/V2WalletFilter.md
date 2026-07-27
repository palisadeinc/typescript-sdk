# V2WalletFilter


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**vaultId** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**name** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**address** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**alias** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**externalId** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**correlationId** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**blockchain** | [**V2BlockchainFilter**](V2BlockchainFilter.md) |  | [optional] [default to undefined]
**status** | [**Vaultv2WalletStatus**](Vaultv2WalletStatus.md) |  | [optional] [default to undefined]
**createdAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]
**updatedAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]

## Example

```typescript
import { V2WalletFilter } from '@palisade-inc/typescript-sdk';

const instance: V2WalletFilter = {
    id,
    vaultId,
    name,
    address,
    alias,
    externalId,
    correlationId,
    blockchain,
    status,
    createdAt,
    updatedAt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
