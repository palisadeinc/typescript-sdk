# V2HeartbeatRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**version** | **string** | The self-reported version of the device | [default to undefined]
**metadata** | **object** | Self-reported device metadata. This is customer-visible telemetry and must not contain secrets. | [optional] [default to undefined]

## Example

```typescript
import { V2HeartbeatRequest } from '@palisade-inc/typescript-sdk';

const instance: V2HeartbeatRequest = {
    version,
    metadata,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
