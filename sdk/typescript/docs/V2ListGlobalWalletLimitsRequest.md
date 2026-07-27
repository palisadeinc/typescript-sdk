# V2ListGlobalWalletLimitsRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**pageSize** | **number** | The number of results to return per page (default 50, max 1000) | [optional] [default to undefined]
**pageToken** | **string** | The token to retrieve the next page of results | [optional] [default to undefined]
**pagination** | [**V2FilterRequest**](V2FilterRequest.md) |  | [optional] [default to undefined]
**filter** | [**V2WalletLimitFilter**](V2WalletLimitFilter.md) |  | [optional] [default to undefined]
**search** | **string** | Case-insensitive search over wallet limit ID, vault ID, wallet ID, and asset symbol. | [optional] [default to undefined]

## Example

```typescript
import { V2ListGlobalWalletLimitsRequest } from '@palisade-inc/typescript-sdk';

const instance: V2ListGlobalWalletLimitsRequest = {
    pageSize,
    pageToken,
    pagination,
    filter,
    search,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
