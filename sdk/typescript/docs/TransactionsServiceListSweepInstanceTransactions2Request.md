# TransactionsServiceListSweepInstanceTransactions2Request


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**correlationId** | **string** | Correlation ID for this request, used to correlate multiple actions | [optional] [default to undefined]
**pageSize** | **number** | The number of results to return per page (default 50, max 1000) | [optional] [default to undefined]
**pageToken** | **string** | The token to retrieve the next page of results | [optional] [default to undefined]
**pagination** | [**V2FilterRequest**](V2FilterRequest.md) |  | [optional] [default to undefined]

## Example

```typescript
import { TransactionsServiceListSweepInstanceTransactions2Request } from '@palisade-inc/typescript-sdk';

const instance: TransactionsServiceListSweepInstanceTransactions2Request = {
    correlationId,
    pageSize,
    pageToken,
    pagination,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
