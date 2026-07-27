# V2InternalGetNativeOwnershipResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**state** | [**V2NativeOwnershipState**](V2NativeOwnershipState.md) |  | [optional] [default to undefined]
**snapshot** | [**V2NativeOwnershipSnapshot**](V2NativeOwnershipSnapshot.md) |  | [optional] [default to undefined]
**readAt** | **string** | Time at which the service assembled this response. | [optional] [readonly] [default to undefined]
**expiresAt** | **string** | Time after which callers must discard or re-read this response according to state. | [optional] [readonly] [default to undefined]

## Example

```typescript
import { V2InternalGetNativeOwnershipResponse } from '@palisade-inc/typescript-sdk';

const instance: V2InternalGetNativeOwnershipResponse = {
    state,
    snapshot,
    readAt,
    expiresAt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
