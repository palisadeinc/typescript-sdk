# V2Problem


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**code** | **number** |  | [optional] [default to undefined]
**reason** | **string** |  | [optional] [default to undefined]
**domain** | **string** |  | [optional] [default to undefined]
**message** | **string** |  | [optional] [default to undefined]
**retryability** | [**V2Retryability**](V2Retryability.md) |  | [optional] [default to undefined]
**metadata** | **{ [key: string]: string; }** |  | [optional] [default to undefined]

## Example

```typescript
import { V2Problem } from '@palisade-inc/typescript-sdk';

const instance: V2Problem = {
    code,
    reason,
    domain,
    message,
    retryability,
    metadata,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
