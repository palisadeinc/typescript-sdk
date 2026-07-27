# V2SweepInstanceFilter


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**sweepConfigurationId** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**status** | [**V2SweepingInstanceStatus**](V2SweepingInstanceStatus.md) |  | [optional] [default to undefined]
**startedAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]
**completedAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]

## Example

```typescript
import { V2SweepInstanceFilter } from '@palisade-inc/typescript-sdk';

const instance: V2SweepInstanceFilter = {
    id,
    sweepConfigurationId,
    status,
    startedAt,
    completedAt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
