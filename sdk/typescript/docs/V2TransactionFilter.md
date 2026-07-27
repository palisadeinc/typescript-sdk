# V2TransactionFilter


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**status** | [**V2TransactionStatusFilter**](V2TransactionStatusFilter.md) |  | [optional] [default to undefined]
**blockchain** | [**V2BlockchainFilter**](V2BlockchainFilter.md) |  | [optional] [default to undefined]
**assetSymbol** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**createdAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]
**qty** | [**V2NumericFilter**](V2NumericFilter.md) |  | [optional] [default to undefined]
**originAddress** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**destinationAddress** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**transactionId** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**transactionHash** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**externalId** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**updatedAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]
**correlationId** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**type** | [**V2TransactionActionFilter**](V2TransactionActionFilter.md) |  | [optional] [default to undefined]

## Example

```typescript
import { V2TransactionFilter } from '@palisade-inc/typescript-sdk';

const instance: V2TransactionFilter = {
    status,
    blockchain,
    assetSymbol,
    createdAt,
    qty,
    originAddress,
    destinationAddress,
    transactionId,
    transactionHash,
    externalId,
    updatedAt,
    correlationId,
    type,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
