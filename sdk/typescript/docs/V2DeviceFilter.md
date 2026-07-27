# V2DeviceFilter


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**displayName** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**deviceType** | [**V2DeviceType**](V2DeviceType.md) |  | [optional] [default to undefined]
**deviceOwner** | [**V2DeviceOwner**](V2DeviceOwner.md) |  | [optional] [default to undefined]
**approvalStatus** | [**Devicev2ApprovalStatus**](Devicev2ApprovalStatus.md) |  | [optional] [default to undefined]
**enabledStatus** | [**V2EnabledStatus**](V2EnabledStatus.md) |  | [optional] [default to undefined]
**connectionStatus** | [**V2DeviceConnectionStatus**](V2DeviceConnectionStatus.md) |  | [optional] [default to undefined]
**createdAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]
**pairedAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]
**updatedAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]
**lastHeartbeatAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]

## Example

```typescript
import { V2DeviceFilter } from '@palisade-inc/typescript-sdk';

const instance: V2DeviceFilter = {
    id,
    displayName,
    deviceType,
    deviceOwner,
    approvalStatus,
    enabledStatus,
    connectionStatus,
    createdAt,
    pairedAt,
    updatedAt,
    lastHeartbeatAt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
