# V2SweepConfigurationFilter


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**name** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**description** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**blockchain** | [**V2BlockchainFilter**](V2BlockchainFilter.md) |  | [optional] [default to undefined]
**sweepFrequency** | [**V2SweepFrequency**](V2SweepFrequency.md) |  | [optional] [default to undefined]
**status** | [**V2SweepStatus**](V2SweepStatus.md) |  | [optional] [default to undefined]
**sweepRunning** | [**V2BoolFilter**](V2BoolFilter.md) |  | [optional] [default to undefined]
**createdAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]
**updatedAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]
**lastSwept** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]

## Example

```typescript
import { V2SweepConfigurationFilter } from '@palisade-inc/typescript-sdk';

const instance: V2SweepConfigurationFilter = {
    id,
    name,
    description,
    blockchain,
    sweepFrequency,
    status,
    sweepRunning,
    createdAt,
    updatedAt,
    lastSwept,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
