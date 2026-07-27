# V2ListCredentialsRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**pagination** | [**V2FilterRequest**](V2FilterRequest.md) |  | [optional] [default to undefined]
**filter** | [**V2CredentialFilter**](V2CredentialFilter.md) |  | [optional] [default to undefined]
**search** | **string** | Case-insensitive search over non-secret credential metadata: ID, name, description, and client ID. | [optional] [default to undefined]

## Example

```typescript
import { V2ListCredentialsRequest } from '@palisade-inc/typescript-sdk';

const instance: V2ListCredentialsRequest = {
    pagination,
    filter,
    search,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
