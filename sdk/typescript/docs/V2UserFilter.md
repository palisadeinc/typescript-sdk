# V2UserFilter


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**email** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**firstName** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**lastName** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**role** | [**V2Role**](V2Role.md) |  | [optional] [default to undefined]
**status** | [**V2UserStatus**](V2UserStatus.md) |  | [optional] [default to undefined]
**createdAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]
**updatedAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]

## Example

```typescript
import { V2UserFilter } from '@palisade-inc/typescript-sdk';

const instance: V2UserFilter = {
    id,
    email,
    firstName,
    lastName,
    role,
    status,
    createdAt,
    updatedAt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
