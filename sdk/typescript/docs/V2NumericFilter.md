# V2NumericFilter


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**eq** | **string** | Equals | [optional] [default to undefined]
**notEq** | **string** | Not equal to | [optional] [default to undefined]
**_in** | **Array&lt;string&gt;** | Value is in the list | [optional] [default to undefined]
**notIn** | **Array&lt;string&gt;** | Value is not in the list | [optional] [default to undefined]
**isNull** | **boolean** | Check if field is null | [optional] [default to undefined]
**gt** | **string** | Greater than | [optional] [default to undefined]
**gte** | **string** | Greater than or equal to | [optional] [default to undefined]
**lt** | **string** | Less than | [optional] [default to undefined]
**lte** | **string** | Less than or equal to | [optional] [default to undefined]

## Example

```typescript
import { V2NumericFilter } from '@palisade-inc/typescript-sdk';

const instance: V2NumericFilter = {
    eq,
    notEq,
    _in,
    notIn,
    isNull,
    gt,
    gte,
    lt,
    lte,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
