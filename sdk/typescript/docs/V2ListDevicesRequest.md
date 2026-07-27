# V2ListDevicesRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**deviceType** | [**V2DeviceType**](V2DeviceType.md) |  | [default to undefined]
**deviceOwner** | [**V2DeviceOwner**](V2DeviceOwner.md) |  | [optional] [default to undefined]
**pagination** | [**V2FilterRequest**](V2FilterRequest.md) |  | [optional] [default to undefined]
**filter** | [**V2DeviceFilter**](V2DeviceFilter.md) |  | [optional] [default to undefined]
**search** | **string** | Case-insensitive search over device ID and display name. | [optional] [default to undefined]

## Example

```typescript
import { V2ListDevicesRequest } from '@palisade-inc/typescript-sdk';

const instance: V2ListDevicesRequest = {
    deviceType,
    deviceOwner,
    pagination,
    filter,
    search,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
