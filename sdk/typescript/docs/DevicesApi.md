# DevicesApi

All URIs are relative to *https://api.sandbox.palisade.co*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**deviceServiceAddDeviceMetadata**](#deviceserviceadddevicemetadata) | **POST** /v2/devices/metadata | Add device metadata|
|[**deviceServiceCreateDevice**](#deviceservicecreatedevice) | **POST** /v2/devices | Create a new device|
|[**deviceServiceDeleteDevice**](#deviceservicedeletedevice) | **DELETE** /v2/devices/{id} | Delete a device|
|[**deviceServiceGetDevice**](#deviceservicegetdevice) | **GET** /v2/devices/{id} | Get a device|
|[**deviceServiceGetDeviceCredentials**](#deviceservicegetdevicecredentials) | **GET** /v2/devices/credentials | Get device credentials|
|[**deviceServiceGetDevicePairingCredentials**](#deviceservicegetdevicepairingcredentials) | **GET** /v2/devices/{id}/pairing-credentials | Get device pairing credentials|
|[**deviceServiceGetPushToken**](#deviceservicegetpushtoken) | **GET** /v2/devices/push-token | Get push notification token|
|[**deviceServiceGetSelf**](#deviceservicegetself) | **GET** /v2/devices/self | Get device|
|[**deviceServiceHeartbeat**](#deviceserviceheartbeat) | **POST** /v2/devices/heartbeat | Report device heartbeat|
|[**deviceServiceListDevices**](#deviceservicelistdevices) | **GET** /v2/devices | List all devices|
|[**deviceServiceListDevices2**](#deviceservicelistdevices2) | **POST** /v2/devices:list | List all devices|
|[**deviceServicePairDeviceWithCredential**](#deviceservicepairdevicewithcredential) | **POST** /v2/devices/pair-with-credential | Pair a device with an organization|
|[**deviceServiceSetDeviceVersion**](#deviceservicesetdeviceversion) | **POST** /v2/devices/version | Set device version|
|[**deviceServiceTrustOrganization**](#deviceservicetrustorganization) | **POST** /v2/devices/{id}/trust-organization | Trust organization|
|[**deviceServiceUpdateDeviceApprovalStatus**](#deviceserviceupdatedeviceapprovalstatus) | **PUT** /v2/devices/{id}/approval-status | Update device approval status|
|[**deviceServiceUpdateDeviceDisplayName**](#deviceserviceupdatedevicedisplayname) | **PUT** /v2/devices/{id}/display-name | Update device display name|
|[**deviceServiceUpdateDeviceEnabledStatus**](#deviceserviceupdatedeviceenabledstatus) | **PUT** /v2/devices/{id}/enabled-status | Update device enabled status|

# **deviceServiceAddDeviceMetadata**
> object deviceServiceAddDeviceMetadata(v2AddDeviceMetadataRequest)

Add key/value metadata to the device specified in the JWT

### Example

```typescript
import {
    DevicesApi,
    Configuration,
    V2AddDeviceMetadataRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new DevicesApi(configuration);

let v2AddDeviceMetadataRequest: V2AddDeviceMetadataRequest; //

const { status, data } = await apiInstance.deviceServiceAddDeviceMetadata(
    v2AddDeviceMetadataRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2AddDeviceMetadataRequest** | **V2AddDeviceMetadataRequest**|  | |


### Return type

**object**

### Authorization

[TokenAuth](../README.md#TokenAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | A successful response. |  -  |
|**400** | Returned when the request is malformed or invalid. |  -  |
|**401** | Returned when the request was unauthorized. |  -  |
|**403** | Returned when the request was forbidden. |  -  |
|**404** | Returned when the resource does not exist. |  -  |
|**0** | An unexpected error response. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deviceServiceCreateDevice**
> V2Device deviceServiceCreateDevice(v2CreateDeviceRequest)

Create a new device in your organization ready to pair with a physical device

### Example

```typescript
import {
    DevicesApi,
    Configuration,
    V2CreateDeviceRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new DevicesApi(configuration);

let v2CreateDeviceRequest: V2CreateDeviceRequest; //

const { status, data } = await apiInstance.deviceServiceCreateDevice(
    v2CreateDeviceRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2CreateDeviceRequest** | **V2CreateDeviceRequest**|  | |


### Return type

**V2Device**

### Authorization

[TokenAuth](../README.md#TokenAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |
|**400** | Returned when the request is malformed or invalid. |  -  |
|**401** | Returned when the request was unauthorized. |  -  |
|**403** | Returned when the request was forbidden. |  -  |
|**404** | Returned when the resource does not exist. |  -  |
|**0** | An unexpected error response. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deviceServiceDeleteDevice**
> V2Device deviceServiceDeleteDevice()

Delete a specific device by ID. This action can only be performed for unapproved devices at this time.

### Example

```typescript
import {
    DevicesApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new DevicesApi(configuration);

let id: string; //The device ID (default to undefined)

const { status, data } = await apiInstance.deviceServiceDeleteDevice(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The device ID | defaults to undefined|


### Return type

**V2Device**

### Authorization

[TokenAuth](../README.md#TokenAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |
|**400** | Returned when the request is malformed or invalid. |  -  |
|**401** | Returned when the request was unauthorized. |  -  |
|**403** | Returned when the request was forbidden. |  -  |
|**404** | Returned when the resource does not exist. |  -  |
|**0** | An unexpected error response. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deviceServiceGetDevice**
> V2Device deviceServiceGetDevice()

Get a specific device by ID

### Example

```typescript
import {
    DevicesApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new DevicesApi(configuration);

let id: string; //The device ID (default to undefined)

const { status, data } = await apiInstance.deviceServiceGetDevice(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The device ID | defaults to undefined|


### Return type

**V2Device**

### Authorization

[TokenAuth](../README.md#TokenAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |
|**400** | Returned when the request is malformed or invalid. |  -  |
|**401** | Returned when the request was unauthorized. |  -  |
|**403** | Returned when the request was forbidden. |  -  |
|**404** | Returned when the resource does not exist. |  -  |
|**0** | An unexpected error response. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deviceServiceGetDeviceCredentials**
> V2GetDeviceCredentialsResponse deviceServiceGetDeviceCredentials()

Get device credentials for the device specified in the JWT

### Example

```typescript
import {
    DevicesApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new DevicesApi(configuration);

const { status, data } = await apiInstance.deviceServiceGetDeviceCredentials();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**V2GetDeviceCredentialsResponse**

### Authorization

[TokenAuth](../README.md#TokenAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | A successful response. |  -  |
|**400** | Returned when the request is malformed or invalid. |  -  |
|**401** | Returned when the request was unauthorized. |  -  |
|**403** | Returned when the request was forbidden. |  -  |
|**404** | Returned when the resource does not exist. |  -  |
|**0** | An unexpected error response. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deviceServiceGetDevicePairingCredentials**
> V2PairingCredentials deviceServiceGetDevicePairingCredentials()

Get a new set of pairing credentials for a device by ID

### Example

```typescript
import {
    DevicesApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new DevicesApi(configuration);

let id: string; //The device ID (default to undefined)

const { status, data } = await apiInstance.deviceServiceGetDevicePairingCredentials(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The device ID | defaults to undefined|


### Return type

**V2PairingCredentials**

### Authorization

[TokenAuth](../README.md#TokenAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |
|**400** | Returned when the request is malformed or invalid. |  -  |
|**401** | Returned when the request was unauthorized. |  -  |
|**403** | Returned when the request was forbidden. |  -  |
|**404** | Returned when the resource does not exist. |  -  |
|**0** | An unexpected error response. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deviceServiceGetPushToken**
> V2GetPushTokenResponse deviceServiceGetPushToken()

Get a new push notification token for the device specified in the JWT

### Example

```typescript
import {
    DevicesApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new DevicesApi(configuration);

const { status, data } = await apiInstance.deviceServiceGetPushToken();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**V2GetPushTokenResponse**

### Authorization

[TokenAuth](../README.md#TokenAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | A successful response. |  -  |
|**400** | Returned when the request is malformed or invalid. |  -  |
|**401** | Returned when the request was unauthorized. |  -  |
|**403** | Returned when the request was forbidden. |  -  |
|**404** | Returned when the resource does not exist. |  -  |
|**0** | An unexpected error response. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deviceServiceGetSelf**
> V2Device deviceServiceGetSelf()

Get the device specified in the JWT

### Example

```typescript
import {
    DevicesApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new DevicesApi(configuration);

const { status, data } = await apiInstance.deviceServiceGetSelf();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**V2Device**

### Authorization

[TokenAuth](../README.md#TokenAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |
|**400** | Returned when the request is malformed or invalid. |  -  |
|**401** | Returned when the request was unauthorized. |  -  |
|**403** | Returned when the request was forbidden. |  -  |
|**404** | Returned when the resource does not exist. |  -  |
|**0** | An unexpected error response. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deviceServiceHeartbeat**
> object deviceServiceHeartbeat(v2HeartbeatRequest)

Report the liveness, version, and metadata of the device specified in the JWT

### Example

```typescript
import {
    DevicesApi,
    Configuration,
    V2HeartbeatRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new DevicesApi(configuration);

let v2HeartbeatRequest: V2HeartbeatRequest; //

const { status, data } = await apiInstance.deviceServiceHeartbeat(
    v2HeartbeatRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2HeartbeatRequest** | **V2HeartbeatRequest**|  | |


### Return type

**object**

### Authorization

[TokenAuth](../README.md#TokenAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | A successful response. |  -  |
|**400** | Returned when the request is malformed or invalid. |  -  |
|**401** | Returned when the request was unauthorized. |  -  |
|**403** | Returned when the request was forbidden. |  -  |
|**404** | Returned when the resource does not exist. |  -  |
|**0** | An unexpected error response. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deviceServiceListDevices**
> V2ListDevicesResponse deviceServiceListDevices()

List all devices associated with a user or organization

### Example

```typescript
import {
    DevicesApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new DevicesApi(configuration);

let deviceType: 'MOBILE' | 'CLOUD'; //The device type (default to undefined)
let deviceOwner: 'THIS_ORGANIZATION' | 'TRUSTED_ORGANIZATION'; //The device owner (optional) (default to undefined)
let paginationPageSize: number; //Number of results per page (default 50, max 1000) (optional) (default to undefined)
let paginationPageToken: string; //Token for pagination from previous response (optional) (default to undefined)
let paginationOrderBy: string; //Field to order results by (optional) (default to undefined)
let paginationOrder: 'SORT_ORDER_ASC' | 'SORT_ORDER_DESC'; //Sort order (ASC or DESC) (optional) (default to undefined)
let filterIdEq: string; //Exact match (optional) (default to undefined)
let filterIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterDisplayNameEq: string; //Exact match (optional) (default to undefined)
let filterDisplayNameNotEq: string; //Not equal to (optional) (default to undefined)
let filterDisplayNameContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterDisplayNameStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterDisplayNameEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterDisplayNameIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterDisplayNameNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterDisplayNameIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterDeviceType: 'MOBILE' | 'CLOUD'; //Filter by device type (optional) (default to undefined)
let filterDeviceOwner: 'THIS_ORGANIZATION' | 'TRUSTED_ORGANIZATION'; //Filter by device owner (optional) (default to undefined)
let filterApprovalStatus: 'PENDING' | 'APPROVED' | 'REJECTED'; //Filter by approval status (optional) (default to undefined)
let filterEnabledStatus: 'ENABLED_STATUS_PENDING' | 'ENABLED' | 'DISABLED'; //Filter by enabled status (optional) (default to undefined)
let filterConnectionStatus: 'ONLINE' | 'OFFLINE' | 'UNKNOWN' | 'UNSUPPORTED'; //Filter by connection status (optional) (default to undefined)
let filterCreatedAtEq: string; //Exact timestamp match (optional) (default to undefined)
let filterCreatedAtNotEq: string; //Not equal to timestamp (optional) (default to undefined)
let filterCreatedAtBefore: string; //Before this timestamp (optional) (default to undefined)
let filterCreatedAtAfter: string; //After this timestamp (optional) (default to undefined)
let filterCreatedAtGte: string; //Greater than or equal to timestamp (optional) (default to undefined)
let filterCreatedAtLte: string; //Less than or equal to timestamp (optional) (default to undefined)
let filterCreatedAtBetweenStart: string; //Start of time range (inclusive) (optional) (default to undefined)
let filterCreatedAtBetweenEnd: string; //End of time range (inclusive) (optional) (default to undefined)
let filterCreatedAtIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterCreatedAtRelativeDays: number; //Relative days from now (negative for past, positive for future) (optional) (default to undefined)
let filterPairedAtEq: string; //Exact timestamp match (optional) (default to undefined)
let filterPairedAtNotEq: string; //Not equal to timestamp (optional) (default to undefined)
let filterPairedAtBefore: string; //Before this timestamp (optional) (default to undefined)
let filterPairedAtAfter: string; //After this timestamp (optional) (default to undefined)
let filterPairedAtGte: string; //Greater than or equal to timestamp (optional) (default to undefined)
let filterPairedAtLte: string; //Less than or equal to timestamp (optional) (default to undefined)
let filterPairedAtBetweenStart: string; //Start of time range (inclusive) (optional) (default to undefined)
let filterPairedAtBetweenEnd: string; //End of time range (inclusive) (optional) (default to undefined)
let filterPairedAtIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterPairedAtRelativeDays: number; //Relative days from now (negative for past, positive for future) (optional) (default to undefined)
let filterUpdatedAtEq: string; //Exact timestamp match (optional) (default to undefined)
let filterUpdatedAtNotEq: string; //Not equal to timestamp (optional) (default to undefined)
let filterUpdatedAtBefore: string; //Before this timestamp (optional) (default to undefined)
let filterUpdatedAtAfter: string; //After this timestamp (optional) (default to undefined)
let filterUpdatedAtGte: string; //Greater than or equal to timestamp (optional) (default to undefined)
let filterUpdatedAtLte: string; //Less than or equal to timestamp (optional) (default to undefined)
let filterUpdatedAtBetweenStart: string; //Start of time range (inclusive) (optional) (default to undefined)
let filterUpdatedAtBetweenEnd: string; //End of time range (inclusive) (optional) (default to undefined)
let filterUpdatedAtIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterUpdatedAtRelativeDays: number; //Relative days from now (negative for past, positive for future) (optional) (default to undefined)
let filterLastHeartbeatAtEq: string; //Exact timestamp match (optional) (default to undefined)
let filterLastHeartbeatAtNotEq: string; //Not equal to timestamp (optional) (default to undefined)
let filterLastHeartbeatAtBefore: string; //Before this timestamp (optional) (default to undefined)
let filterLastHeartbeatAtAfter: string; //After this timestamp (optional) (default to undefined)
let filterLastHeartbeatAtGte: string; //Greater than or equal to timestamp (optional) (default to undefined)
let filterLastHeartbeatAtLte: string; //Less than or equal to timestamp (optional) (default to undefined)
let filterLastHeartbeatAtBetweenStart: string; //Start of time range (inclusive) (optional) (default to undefined)
let filterLastHeartbeatAtBetweenEnd: string; //End of time range (inclusive) (optional) (default to undefined)
let filterLastHeartbeatAtIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterLastHeartbeatAtRelativeDays: number; //Relative days from now (negative for past, positive for future) (optional) (default to undefined)
let search: string; //Case-insensitive search over device ID and display name. (optional) (default to undefined)

const { status, data } = await apiInstance.deviceServiceListDevices(
    deviceType,
    deviceOwner,
    paginationPageSize,
    paginationPageToken,
    paginationOrderBy,
    paginationOrder,
    filterIdEq,
    filterIdNotEq,
    filterIdContains,
    filterIdStartsWith,
    filterIdEndsWith,
    filterIdIn,
    filterIdNotIn,
    filterIdIsNull,
    filterDisplayNameEq,
    filterDisplayNameNotEq,
    filterDisplayNameContains,
    filterDisplayNameStartsWith,
    filterDisplayNameEndsWith,
    filterDisplayNameIn,
    filterDisplayNameNotIn,
    filterDisplayNameIsNull,
    filterDeviceType,
    filterDeviceOwner,
    filterApprovalStatus,
    filterEnabledStatus,
    filterConnectionStatus,
    filterCreatedAtEq,
    filterCreatedAtNotEq,
    filterCreatedAtBefore,
    filterCreatedAtAfter,
    filterCreatedAtGte,
    filterCreatedAtLte,
    filterCreatedAtBetweenStart,
    filterCreatedAtBetweenEnd,
    filterCreatedAtIsNull,
    filterCreatedAtRelativeDays,
    filterPairedAtEq,
    filterPairedAtNotEq,
    filterPairedAtBefore,
    filterPairedAtAfter,
    filterPairedAtGte,
    filterPairedAtLte,
    filterPairedAtBetweenStart,
    filterPairedAtBetweenEnd,
    filterPairedAtIsNull,
    filterPairedAtRelativeDays,
    filterUpdatedAtEq,
    filterUpdatedAtNotEq,
    filterUpdatedAtBefore,
    filterUpdatedAtAfter,
    filterUpdatedAtGte,
    filterUpdatedAtLte,
    filterUpdatedAtBetweenStart,
    filterUpdatedAtBetweenEnd,
    filterUpdatedAtIsNull,
    filterUpdatedAtRelativeDays,
    filterLastHeartbeatAtEq,
    filterLastHeartbeatAtNotEq,
    filterLastHeartbeatAtBefore,
    filterLastHeartbeatAtAfter,
    filterLastHeartbeatAtGte,
    filterLastHeartbeatAtLte,
    filterLastHeartbeatAtBetweenStart,
    filterLastHeartbeatAtBetweenEnd,
    filterLastHeartbeatAtIsNull,
    filterLastHeartbeatAtRelativeDays,
    search
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **deviceType** | [**&#39;MOBILE&#39; | &#39;CLOUD&#39;**]**Array<&#39;MOBILE&#39; &#124; &#39;CLOUD&#39;>** | The device type | defaults to undefined|
| **deviceOwner** | [**&#39;THIS_ORGANIZATION&#39; | &#39;TRUSTED_ORGANIZATION&#39;**]**Array<&#39;THIS_ORGANIZATION&#39; &#124; &#39;TRUSTED_ORGANIZATION&#39;>** | The device owner | (optional) defaults to undefined|
| **paginationPageSize** | [**number**] | Number of results per page (default 50, max 1000) | (optional) defaults to undefined|
| **paginationPageToken** | [**string**] | Token for pagination from previous response | (optional) defaults to undefined|
| **paginationOrderBy** | [**string**] | Field to order results by | (optional) defaults to undefined|
| **paginationOrder** | [**&#39;SORT_ORDER_ASC&#39; | &#39;SORT_ORDER_DESC&#39;**]**Array<&#39;SORT_ORDER_ASC&#39; &#124; &#39;SORT_ORDER_DESC&#39;>** | Sort order (ASC or DESC) | (optional) defaults to undefined|
| **filterIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterDisplayNameEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterDisplayNameNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterDisplayNameContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterDisplayNameStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterDisplayNameEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterDisplayNameIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterDisplayNameNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterDisplayNameIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterDeviceType** | [**&#39;MOBILE&#39; | &#39;CLOUD&#39;**]**Array<&#39;MOBILE&#39; &#124; &#39;CLOUD&#39;>** | Filter by device type | (optional) defaults to undefined|
| **filterDeviceOwner** | [**&#39;THIS_ORGANIZATION&#39; | &#39;TRUSTED_ORGANIZATION&#39;**]**Array<&#39;THIS_ORGANIZATION&#39; &#124; &#39;TRUSTED_ORGANIZATION&#39;>** | Filter by device owner | (optional) defaults to undefined|
| **filterApprovalStatus** | [**&#39;PENDING&#39; | &#39;APPROVED&#39; | &#39;REJECTED&#39;**]**Array<&#39;PENDING&#39; &#124; &#39;APPROVED&#39; &#124; &#39;REJECTED&#39;>** | Filter by approval status | (optional) defaults to undefined|
| **filterEnabledStatus** | [**&#39;ENABLED_STATUS_PENDING&#39; | &#39;ENABLED&#39; | &#39;DISABLED&#39;**]**Array<&#39;ENABLED_STATUS_PENDING&#39; &#124; &#39;ENABLED&#39; &#124; &#39;DISABLED&#39;>** | Filter by enabled status | (optional) defaults to undefined|
| **filterConnectionStatus** | [**&#39;ONLINE&#39; | &#39;OFFLINE&#39; | &#39;UNKNOWN&#39; | &#39;UNSUPPORTED&#39;**]**Array<&#39;ONLINE&#39; &#124; &#39;OFFLINE&#39; &#124; &#39;UNKNOWN&#39; &#124; &#39;UNSUPPORTED&#39;>** | Filter by connection status | (optional) defaults to undefined|
| **filterCreatedAtEq** | [**string**] | Exact timestamp match | (optional) defaults to undefined|
| **filterCreatedAtNotEq** | [**string**] | Not equal to timestamp | (optional) defaults to undefined|
| **filterCreatedAtBefore** | [**string**] | Before this timestamp | (optional) defaults to undefined|
| **filterCreatedAtAfter** | [**string**] | After this timestamp | (optional) defaults to undefined|
| **filterCreatedAtGte** | [**string**] | Greater than or equal to timestamp | (optional) defaults to undefined|
| **filterCreatedAtLte** | [**string**] | Less than or equal to timestamp | (optional) defaults to undefined|
| **filterCreatedAtBetweenStart** | [**string**] | Start of time range (inclusive) | (optional) defaults to undefined|
| **filterCreatedAtBetweenEnd** | [**string**] | End of time range (inclusive) | (optional) defaults to undefined|
| **filterCreatedAtIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterCreatedAtRelativeDays** | [**number**] | Relative days from now (negative for past, positive for future) | (optional) defaults to undefined|
| **filterPairedAtEq** | [**string**] | Exact timestamp match | (optional) defaults to undefined|
| **filterPairedAtNotEq** | [**string**] | Not equal to timestamp | (optional) defaults to undefined|
| **filterPairedAtBefore** | [**string**] | Before this timestamp | (optional) defaults to undefined|
| **filterPairedAtAfter** | [**string**] | After this timestamp | (optional) defaults to undefined|
| **filterPairedAtGte** | [**string**] | Greater than or equal to timestamp | (optional) defaults to undefined|
| **filterPairedAtLte** | [**string**] | Less than or equal to timestamp | (optional) defaults to undefined|
| **filterPairedAtBetweenStart** | [**string**] | Start of time range (inclusive) | (optional) defaults to undefined|
| **filterPairedAtBetweenEnd** | [**string**] | End of time range (inclusive) | (optional) defaults to undefined|
| **filterPairedAtIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterPairedAtRelativeDays** | [**number**] | Relative days from now (negative for past, positive for future) | (optional) defaults to undefined|
| **filterUpdatedAtEq** | [**string**] | Exact timestamp match | (optional) defaults to undefined|
| **filterUpdatedAtNotEq** | [**string**] | Not equal to timestamp | (optional) defaults to undefined|
| **filterUpdatedAtBefore** | [**string**] | Before this timestamp | (optional) defaults to undefined|
| **filterUpdatedAtAfter** | [**string**] | After this timestamp | (optional) defaults to undefined|
| **filterUpdatedAtGte** | [**string**] | Greater than or equal to timestamp | (optional) defaults to undefined|
| **filterUpdatedAtLte** | [**string**] | Less than or equal to timestamp | (optional) defaults to undefined|
| **filterUpdatedAtBetweenStart** | [**string**] | Start of time range (inclusive) | (optional) defaults to undefined|
| **filterUpdatedAtBetweenEnd** | [**string**] | End of time range (inclusive) | (optional) defaults to undefined|
| **filterUpdatedAtIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterUpdatedAtRelativeDays** | [**number**] | Relative days from now (negative for past, positive for future) | (optional) defaults to undefined|
| **filterLastHeartbeatAtEq** | [**string**] | Exact timestamp match | (optional) defaults to undefined|
| **filterLastHeartbeatAtNotEq** | [**string**] | Not equal to timestamp | (optional) defaults to undefined|
| **filterLastHeartbeatAtBefore** | [**string**] | Before this timestamp | (optional) defaults to undefined|
| **filterLastHeartbeatAtAfter** | [**string**] | After this timestamp | (optional) defaults to undefined|
| **filterLastHeartbeatAtGte** | [**string**] | Greater than or equal to timestamp | (optional) defaults to undefined|
| **filterLastHeartbeatAtLte** | [**string**] | Less than or equal to timestamp | (optional) defaults to undefined|
| **filterLastHeartbeatAtBetweenStart** | [**string**] | Start of time range (inclusive) | (optional) defaults to undefined|
| **filterLastHeartbeatAtBetweenEnd** | [**string**] | End of time range (inclusive) | (optional) defaults to undefined|
| **filterLastHeartbeatAtIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterLastHeartbeatAtRelativeDays** | [**number**] | Relative days from now (negative for past, positive for future) | (optional) defaults to undefined|
| **search** | [**string**] | Case-insensitive search over device ID and display name. | (optional) defaults to undefined|


### Return type

**V2ListDevicesResponse**

### Authorization

[TokenAuth](../README.md#TokenAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | A successful response. |  -  |
|**400** | Returned when the request is malformed or invalid. |  -  |
|**401** | Returned when the request was unauthorized. |  -  |
|**403** | Returned when the request was forbidden. |  -  |
|**404** | Returned when the resource does not exist. |  -  |
|**0** | An unexpected error response. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deviceServiceListDevices2**
> V2ListDevicesResponse deviceServiceListDevices2(v2ListDevicesRequest)

List all devices associated with a user or organization

### Example

```typescript
import {
    DevicesApi,
    Configuration,
    V2ListDevicesRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new DevicesApi(configuration);

let v2ListDevicesRequest: V2ListDevicesRequest; //

const { status, data } = await apiInstance.deviceServiceListDevices2(
    v2ListDevicesRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2ListDevicesRequest** | **V2ListDevicesRequest**|  | |


### Return type

**V2ListDevicesResponse**

### Authorization

[TokenAuth](../README.md#TokenAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | A successful response. |  -  |
|**400** | Returned when the request is malformed or invalid. |  -  |
|**401** | Returned when the request was unauthorized. |  -  |
|**403** | Returned when the request was forbidden. |  -  |
|**404** | Returned when the resource does not exist. |  -  |
|**0** | An unexpected error response. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deviceServicePairDeviceWithCredential**
> V2Device deviceServicePairDeviceWithCredential(v2PairDeviceWithCredentialRequest)

Pair the device specified in the JWT

### Example

```typescript
import {
    DevicesApi,
    Configuration,
    V2PairDeviceWithCredentialRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new DevicesApi(configuration);

let v2PairDeviceWithCredentialRequest: V2PairDeviceWithCredentialRequest; //

const { status, data } = await apiInstance.deviceServicePairDeviceWithCredential(
    v2PairDeviceWithCredentialRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2PairDeviceWithCredentialRequest** | **V2PairDeviceWithCredentialRequest**|  | |


### Return type

**V2Device**

### Authorization

[TokenAuth](../README.md#TokenAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |
|**400** | Returned when the request is malformed or invalid. |  -  |
|**401** | Returned when the request was unauthorized. |  -  |
|**403** | Returned when the request was forbidden. |  -  |
|**404** | Returned when the resource does not exist. |  -  |
|**0** | An unexpected error response. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deviceServiceSetDeviceVersion**
> object deviceServiceSetDeviceVersion(v2SetDeviceVersionRequest)

Set the version of the device specified in the JWT

### Example

```typescript
import {
    DevicesApi,
    Configuration,
    V2SetDeviceVersionRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new DevicesApi(configuration);

let v2SetDeviceVersionRequest: V2SetDeviceVersionRequest; //

const { status, data } = await apiInstance.deviceServiceSetDeviceVersion(
    v2SetDeviceVersionRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2SetDeviceVersionRequest** | **V2SetDeviceVersionRequest**|  | |


### Return type

**object**

### Authorization

[TokenAuth](../README.md#TokenAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | A successful response. |  -  |
|**400** | Returned when the request is malformed or invalid. |  -  |
|**401** | Returned when the request was unauthorized. |  -  |
|**403** | Returned when the request was forbidden. |  -  |
|**404** | Returned when the resource does not exist. |  -  |
|**0** | An unexpected error response. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deviceServiceTrustOrganization**
> V2TrustedOrganization deviceServiceTrustOrganization(deviceServiceTrustOrganizationRequest)

Trust a new organization to use this device in it\'s controls

### Example

```typescript
import {
    DevicesApi,
    Configuration,
    DeviceServiceTrustOrganizationRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new DevicesApi(configuration);

let id: string; //The device ID (default to undefined)
let deviceServiceTrustOrganizationRequest: DeviceServiceTrustOrganizationRequest; //

const { status, data } = await apiInstance.deviceServiceTrustOrganization(
    id,
    deviceServiceTrustOrganizationRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **deviceServiceTrustOrganizationRequest** | **DeviceServiceTrustOrganizationRequest**|  | |
| **id** | [**string**] | The device ID | defaults to undefined|


### Return type

**V2TrustedOrganization**

### Authorization

[TokenAuth](../README.md#TokenAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |
|**400** | Returned when the request is malformed or invalid. |  -  |
|**401** | Returned when the request was unauthorized. |  -  |
|**403** | Returned when the request was forbidden. |  -  |
|**404** | Returned when the resource does not exist. |  -  |
|**0** | An unexpected error response. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deviceServiceUpdateDeviceApprovalStatus**
> V2Device deviceServiceUpdateDeviceApprovalStatus(deviceServiceUpdateDeviceApprovalStatusRequest)

Update the approval status of a device by ID

### Example

```typescript
import {
    DevicesApi,
    Configuration,
    DeviceServiceUpdateDeviceApprovalStatusRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new DevicesApi(configuration);

let id: string; //The device ID (default to undefined)
let deviceServiceUpdateDeviceApprovalStatusRequest: DeviceServiceUpdateDeviceApprovalStatusRequest; //

const { status, data } = await apiInstance.deviceServiceUpdateDeviceApprovalStatus(
    id,
    deviceServiceUpdateDeviceApprovalStatusRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **deviceServiceUpdateDeviceApprovalStatusRequest** | **DeviceServiceUpdateDeviceApprovalStatusRequest**|  | |
| **id** | [**string**] | The device ID | defaults to undefined|


### Return type

**V2Device**

### Authorization

[TokenAuth](../README.md#TokenAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |
|**400** | Returned when the request is malformed or invalid. |  -  |
|**401** | Returned when the request was unauthorized. |  -  |
|**403** | Returned when the request was forbidden. |  -  |
|**404** | Returned when the resource does not exist. |  -  |
|**0** | An unexpected error response. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deviceServiceUpdateDeviceDisplayName**
> V2Device deviceServiceUpdateDeviceDisplayName(deviceServiceUpdateDeviceDisplayNameRequest)

Update the display name of a device by ID

### Example

```typescript
import {
    DevicesApi,
    Configuration,
    DeviceServiceUpdateDeviceDisplayNameRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new DevicesApi(configuration);

let id: string; //The device ID (default to undefined)
let deviceServiceUpdateDeviceDisplayNameRequest: DeviceServiceUpdateDeviceDisplayNameRequest; //

const { status, data } = await apiInstance.deviceServiceUpdateDeviceDisplayName(
    id,
    deviceServiceUpdateDeviceDisplayNameRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **deviceServiceUpdateDeviceDisplayNameRequest** | **DeviceServiceUpdateDeviceDisplayNameRequest**|  | |
| **id** | [**string**] | The device ID | defaults to undefined|


### Return type

**V2Device**

### Authorization

[TokenAuth](../README.md#TokenAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |
|**400** | Returned when the request is malformed or invalid. |  -  |
|**401** | Returned when the request was unauthorized. |  -  |
|**403** | Returned when the request was forbidden. |  -  |
|**404** | Returned when the resource does not exist. |  -  |
|**0** | An unexpected error response. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deviceServiceUpdateDeviceEnabledStatus**
> V2Device deviceServiceUpdateDeviceEnabledStatus(deviceServiceUpdateDeviceEnabledStatusRequest)

Update the enabled status of a device by ID

### Example

```typescript
import {
    DevicesApi,
    Configuration,
    DeviceServiceUpdateDeviceEnabledStatusRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new DevicesApi(configuration);

let id: string; //The device ID (default to undefined)
let deviceServiceUpdateDeviceEnabledStatusRequest: DeviceServiceUpdateDeviceEnabledStatusRequest; //

const { status, data } = await apiInstance.deviceServiceUpdateDeviceEnabledStatus(
    id,
    deviceServiceUpdateDeviceEnabledStatusRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **deviceServiceUpdateDeviceEnabledStatusRequest** | **DeviceServiceUpdateDeviceEnabledStatusRequest**|  | |
| **id** | [**string**] | The device ID | defaults to undefined|


### Return type

**V2Device**

### Authorization

[TokenAuth](../README.md#TokenAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |
|**400** | Returned when the request is malformed or invalid. |  -  |
|**401** | Returned when the request was unauthorized. |  -  |
|**403** | Returned when the request was forbidden. |  -  |
|**404** | Returned when the resource does not exist. |  -  |
|**0** | An unexpected error response. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

