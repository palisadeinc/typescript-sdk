# V2ListUsersRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**role** | [**V2Role**](V2Role.md) |  | [optional] [default to undefined]
**filter** | [**V2UserFilter**](V2UserFilter.md) |  | [optional] [default to undefined]
**pagination** | [**V2FilterRequest**](V2FilterRequest.md) |  | [optional] [default to undefined]
**search** | **string** | Case-insensitive search over user name and email. | [optional] [default to undefined]

## Example

```typescript
import { V2ListUsersRequest } from '@palisade-inc/typescript-sdk';

const instance: V2ListUsersRequest = {
    role,
    filter,
    pagination,
    search,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
