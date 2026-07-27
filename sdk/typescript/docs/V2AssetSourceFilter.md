# V2AssetSourceFilter


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**eq** | [**V2AssetSource**](V2AssetSource.md) |  | [optional] [default to undefined]
**notEq** | [**V2AssetSource**](V2AssetSource.md) |  | [optional] [default to undefined]
**_in** | [**Array&lt;V2AssetSource&gt;**](V2AssetSource.md) | Asset source is in this list | [optional] [default to undefined]
**notIn** | [**Array&lt;V2AssetSource&gt;**](V2AssetSource.md) | Asset source is not in this list | [optional] [default to undefined]

## Example

```typescript
import { V2AssetSourceFilter } from '@palisade-inc/typescript-sdk';

const instance: V2AssetSourceFilter = {
    eq,
    notEq,
    _in,
    notIn,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
