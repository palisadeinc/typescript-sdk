# V2InternalGetSelfCredentialPermissionsResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**permissions** | **Array&lt;string&gt;** | The permissions granted to the calling credential | [default to undefined]
**hash** | **string** | Versioned hash of the returned permissions (algorithm prefix included). Callers must verify this matches the hash in their token before trusting the permissions. | [default to undefined]

## Example

```typescript
import { V2InternalGetSelfCredentialPermissionsResponse } from '@palisade-inc/typescript-sdk';

const instance: V2InternalGetSelfCredentialPermissionsResponse = {
    permissions,
    hash,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
