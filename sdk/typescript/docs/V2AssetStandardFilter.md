# V2AssetStandardFilter


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**eq** | [**V2Standard**](V2Standard.md) |  | [optional] [default to undefined]
**notEq** | [**V2Standard**](V2Standard.md) |  | [optional] [default to undefined]
**_in** | [**Array&lt;V2Standard&gt;**](V2Standard.md) | Asset standard is in this list | [optional] [default to undefined]
**notIn** | [**Array&lt;V2Standard&gt;**](V2Standard.md) | Asset standard is not in this list | [optional] [default to undefined]

## Example

```typescript
import { V2AssetStandardFilter } from '@palisade-inc/typescript-sdk';

const instance: V2AssetStandardFilter = {
    eq,
    notEq,
    _in,
    notIn,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
