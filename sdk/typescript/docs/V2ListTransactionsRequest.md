# V2ListTransactionsRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**filter** | [**V2TransactionFilter**](V2TransactionFilter.md) |  | [optional] [default to undefined]
**pagination** | [**V2FilterRequest**](V2FilterRequest.md) |  | [optional] [default to undefined]
**search** | **string** | Case-insensitive free-text search over transaction ID, transaction hash, external ID, correlation ID, asset symbol, origin address, and destination address. | [optional] [default to undefined]

## Example

```typescript
import { V2ListTransactionsRequest } from '@palisade-inc/typescript-sdk';

const instance: V2ListTransactionsRequest = {
    filter,
    pagination,
    search,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
