# V2TransactionActionFilter


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**eq** | [**Transactionsv2TransactionAction**](Transactionsv2TransactionAction.md) |  | [optional] [default to undefined]
**notEq** | [**Transactionsv2TransactionAction**](Transactionsv2TransactionAction.md) |  | [optional] [default to undefined]
**_in** | [**Array&lt;Transactionsv2TransactionAction&gt;**](Transactionsv2TransactionAction.md) | Transaction type is in this list | [optional] [default to undefined]
**notIn** | [**Array&lt;Transactionsv2TransactionAction&gt;**](Transactionsv2TransactionAction.md) | Transaction type is not in this list | [optional] [default to undefined]

## Example

```typescript
import { V2TransactionActionFilter } from '@palisade-inc/typescript-sdk';

const instance: V2TransactionActionFilter = {
    eq,
    notEq,
    _in,
    notIn,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
