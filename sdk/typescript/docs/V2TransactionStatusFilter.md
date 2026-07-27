# V2TransactionStatusFilter


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**eq** | [**Transactionsv2TransactionStatus**](Transactionsv2TransactionStatus.md) |  | [optional] [default to undefined]
**notEq** | [**Transactionsv2TransactionStatus**](Transactionsv2TransactionStatus.md) |  | [optional] [default to undefined]
**_in** | [**Array&lt;Transactionsv2TransactionStatus&gt;**](Transactionsv2TransactionStatus.md) | Transaction status is in this list | [optional] [default to undefined]
**notIn** | [**Array&lt;Transactionsv2TransactionStatus&gt;**](Transactionsv2TransactionStatus.md) | Transaction status is not in this list | [optional] [default to undefined]

## Example

```typescript
import { V2TransactionStatusFilter } from '@palisade-inc/typescript-sdk';

const instance: V2TransactionStatusFilter = {
    eq,
    notEq,
    _in,
    notIn,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
