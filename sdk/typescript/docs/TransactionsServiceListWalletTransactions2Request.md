# TransactionsServiceListWalletTransactions2Request


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**pageSize** | **number** | DEPRECATED: use pagination.page_size instead. The number of results to return per page (default 50, max 1000). | [optional] [default to undefined]
**pageToken** | **string** | DEPRECATED: use pagination.page_token instead. The token to retrieve the next page of results. | [optional] [default to undefined]
**correlationId** | **string** | DEPRECATED: use filter.correlation_id instead. Correlation ID for this request, used to correlate multiple actions. | [optional] [default to undefined]
**filter** | [**V2TransactionFilter**](V2TransactionFilter.md) |  | [optional] [default to undefined]
**pagination** | [**V2FilterRequest**](V2FilterRequest.md) |  | [optional] [default to undefined]
**search** | **string** | Case-insensitive free-text search over transaction ID, transaction hash, external ID, correlation ID, asset symbol, origin address, and destination address. | [optional] [default to undefined]

## Example

```typescript
import { TransactionsServiceListWalletTransactions2Request } from '@palisade-inc/typescript-sdk';

const instance: TransactionsServiceListWalletTransactions2Request = {
    pageSize,
    pageToken,
    correlationId,
    filter,
    pagination,
    search,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
