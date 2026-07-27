# V2CredentialFilter


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**name** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**description** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**clientId** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**category** | [**V2Category**](V2Category.md) |  | [optional] [default to undefined]
**status** | [**V2CredentialStatus**](V2CredentialStatus.md) |  | [optional] [default to undefined]
**active** | [**V2BoolFilter**](V2BoolFilter.md) |  | [optional] [default to undefined]
**createdAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]
**updatedAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]

## Example

```typescript
import { V2CredentialFilter } from '@palisade-inc/typescript-sdk';

const instance: V2CredentialFilter = {
    id,
    name,
    description,
    clientId,
    category,
    status,
    active,
    createdAt,
    updatedAt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
