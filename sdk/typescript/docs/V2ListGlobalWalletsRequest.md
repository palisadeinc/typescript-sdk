# V2ListGlobalWalletsRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**pageSize** | **number** | The number of results to return per page (default 50, max 1000) | [optional] [default to undefined]
**pageToken** | **string** | The token to retrieve the next page of results | [optional] [default to undefined]
**blockchain** | [**V2Blockchain**](V2Blockchain.md) |  | [optional] [default to undefined]
**correlationId** | **string** | Correlation ID for tracking various actions on the wallet | [optional] [default to undefined]
**address** | **string** | The wallet address to filter by | [optional] [default to undefined]
**pagination** | [**V2FilterRequest**](V2FilterRequest.md) |  | [optional] [default to undefined]
**filter** | [**V2WalletFilter**](V2WalletFilter.md) |  | [optional] [default to undefined]
**search** | **string** | Case-insensitive search over wallet ID, name, address, alias, external ID, and correlation ID. | [optional] [default to undefined]

## Example

```typescript
import { V2ListGlobalWalletsRequest } from '@palisade-inc/typescript-sdk';

const instance: V2ListGlobalWalletsRequest = {
    pageSize,
    pageToken,
    blockchain,
    correlationId,
    address,
    pagination,
    filter,
    search,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
