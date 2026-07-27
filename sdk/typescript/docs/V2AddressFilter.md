# V2AddressFilter


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**addressId** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**counterpartyId** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**address** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**name** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**description** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**status** | [**V2AddressStatus**](V2AddressStatus.md) |  | [optional] [default to undefined]
**active** | [**V2BoolFilter**](V2BoolFilter.md) |  | [optional] [default to undefined]
**blockchain** | [**V2BlockchainFilter**](V2BlockchainFilter.md) |  | [optional] [default to undefined]
**createdAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]
**updatedAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]

## Example

```typescript
import { V2AddressFilter } from '@palisade-inc/typescript-sdk';

const instance: V2AddressFilter = {
    addressId,
    counterpartyId,
    address,
    name,
    description,
    status,
    active,
    blockchain,
    createdAt,
    updatedAt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
