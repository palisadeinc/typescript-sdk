# CounterpartyServiceListAddresses2Request


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**pageSize** | **number** | The number of results to return per page (default 50, max 100) | [optional] [default to undefined]
**pageToken** | **string** | The token to retrieve the next page of results | [optional] [default to undefined]
**pagination** | [**V2FilterRequest**](V2FilterRequest.md) |  | [optional] [default to undefined]
**filter** | [**V2AddressFilter**](V2AddressFilter.md) |  | [optional] [default to undefined]
**search** | **string** | Case-insensitive search over address ID, on-chain address, name, and description. | [optional] [default to undefined]

## Example

```typescript
import { CounterpartyServiceListAddresses2Request } from '@palisade-inc/typescript-sdk';

const instance: CounterpartyServiceListAddresses2Request = {
    pageSize,
    pageToken,
    pagination,
    filter,
    search,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
