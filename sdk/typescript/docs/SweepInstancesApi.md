# SweepInstancesApi

All URIs are relative to *https://api.sandbox.palisade.co*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**sweepServiceListSweepInstances**](#sweepservicelistsweepinstances) | **GET** /v2/workflows/sweep/{sweepConfigurationId}/instances | List sweep instances|
|[**sweepServiceListSweepInstances2**](#sweepservicelistsweepinstances2) | **POST** /v2/workflows/sweep/{sweepConfigurationId}/instances:list | List sweep instances|
|[**sweepServiceSweepInstanceByID**](#sweepservicesweepinstancebyid) | **GET** /v2/workflows/sweep/instances/{id} | Get sweep instance by ID|

# **sweepServiceListSweepInstances**
> V2ListSweepInstancesResponse sweepServiceListSweepInstances()

List sweep instances for a sweep configuration

### Example

```typescript
import {
    SweepInstancesApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new SweepInstancesApi(configuration);

let sweepConfigurationId: string; //The ID of the sweep configuration to list instances for (default to undefined)
let pageSize: number; //The number of results to return per page (default 50, max 100) (optional) (default to undefined)
let pageToken: string; //The token to retrieve the next page of results (optional) (default to undefined)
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
let filterSweepConfigurationIdEq: string; //Exact match (optional) (default to undefined)
let filterSweepConfigurationIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterSweepConfigurationIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterSweepConfigurationIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterSweepConfigurationIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterSweepConfigurationIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterSweepConfigurationIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterSweepConfigurationIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterStatus: 'STATUS_COMPLETED' | 'STATUS_FAILED' | 'STATUS_RUNNING' | 'STATUS_CONFIRMATION_PENDING'; //Filter by sweep instance status (optional) (default to undefined)
let filterStartedAtEq: string; //Exact timestamp match (optional) (default to undefined)
let filterStartedAtNotEq: string; //Not equal to timestamp (optional) (default to undefined)
let filterStartedAtBefore: string; //Before this timestamp (optional) (default to undefined)
let filterStartedAtAfter: string; //After this timestamp (optional) (default to undefined)
let filterStartedAtGte: string; //Greater than or equal to timestamp (optional) (default to undefined)
let filterStartedAtLte: string; //Less than or equal to timestamp (optional) (default to undefined)
let filterStartedAtBetweenStart: string; //Start of time range (inclusive) (optional) (default to undefined)
let filterStartedAtBetweenEnd: string; //End of time range (inclusive) (optional) (default to undefined)
let filterStartedAtIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterStartedAtRelativeDays: number; //Relative days from now (negative for past, positive for future) (optional) (default to undefined)
let filterCompletedAtEq: string; //Exact timestamp match (optional) (default to undefined)
let filterCompletedAtNotEq: string; //Not equal to timestamp (optional) (default to undefined)
let filterCompletedAtBefore: string; //Before this timestamp (optional) (default to undefined)
let filterCompletedAtAfter: string; //After this timestamp (optional) (default to undefined)
let filterCompletedAtGte: string; //Greater than or equal to timestamp (optional) (default to undefined)
let filterCompletedAtLte: string; //Less than or equal to timestamp (optional) (default to undefined)
let filterCompletedAtBetweenStart: string; //Start of time range (inclusive) (optional) (default to undefined)
let filterCompletedAtBetweenEnd: string; //End of time range (inclusive) (optional) (default to undefined)
let filterCompletedAtIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterCompletedAtRelativeDays: number; //Relative days from now (negative for past, positive for future) (optional) (default to undefined)
let search: string; //Case-insensitive search over sweep instance ID and sweep configuration ID. (optional) (default to undefined)

const { status, data } = await apiInstance.sweepServiceListSweepInstances(
    sweepConfigurationId,
    pageSize,
    pageToken,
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
    filterSweepConfigurationIdEq,
    filterSweepConfigurationIdNotEq,
    filterSweepConfigurationIdContains,
    filterSweepConfigurationIdStartsWith,
    filterSweepConfigurationIdEndsWith,
    filterSweepConfigurationIdIn,
    filterSweepConfigurationIdNotIn,
    filterSweepConfigurationIdIsNull,
    filterStatus,
    filterStartedAtEq,
    filterStartedAtNotEq,
    filterStartedAtBefore,
    filterStartedAtAfter,
    filterStartedAtGte,
    filterStartedAtLte,
    filterStartedAtBetweenStart,
    filterStartedAtBetweenEnd,
    filterStartedAtIsNull,
    filterStartedAtRelativeDays,
    filterCompletedAtEq,
    filterCompletedAtNotEq,
    filterCompletedAtBefore,
    filterCompletedAtAfter,
    filterCompletedAtGte,
    filterCompletedAtLte,
    filterCompletedAtBetweenStart,
    filterCompletedAtBetweenEnd,
    filterCompletedAtIsNull,
    filterCompletedAtRelativeDays,
    search
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **sweepConfigurationId** | [**string**] | The ID of the sweep configuration to list instances for | defaults to undefined|
| **pageSize** | [**number**] | The number of results to return per page (default 50, max 100) | (optional) defaults to undefined|
| **pageToken** | [**string**] | The token to retrieve the next page of results | (optional) defaults to undefined|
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
| **filterSweepConfigurationIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterSweepConfigurationIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterSweepConfigurationIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterSweepConfigurationIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterSweepConfigurationIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterSweepConfigurationIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterSweepConfigurationIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterSweepConfigurationIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterStatus** | [**&#39;STATUS_COMPLETED&#39; | &#39;STATUS_FAILED&#39; | &#39;STATUS_RUNNING&#39; | &#39;STATUS_CONFIRMATION_PENDING&#39;**]**Array<&#39;STATUS_COMPLETED&#39; &#124; &#39;STATUS_FAILED&#39; &#124; &#39;STATUS_RUNNING&#39; &#124; &#39;STATUS_CONFIRMATION_PENDING&#39;>** | Filter by sweep instance status | (optional) defaults to undefined|
| **filterStartedAtEq** | [**string**] | Exact timestamp match | (optional) defaults to undefined|
| **filterStartedAtNotEq** | [**string**] | Not equal to timestamp | (optional) defaults to undefined|
| **filterStartedAtBefore** | [**string**] | Before this timestamp | (optional) defaults to undefined|
| **filterStartedAtAfter** | [**string**] | After this timestamp | (optional) defaults to undefined|
| **filterStartedAtGte** | [**string**] | Greater than or equal to timestamp | (optional) defaults to undefined|
| **filterStartedAtLte** | [**string**] | Less than or equal to timestamp | (optional) defaults to undefined|
| **filterStartedAtBetweenStart** | [**string**] | Start of time range (inclusive) | (optional) defaults to undefined|
| **filterStartedAtBetweenEnd** | [**string**] | End of time range (inclusive) | (optional) defaults to undefined|
| **filterStartedAtIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterStartedAtRelativeDays** | [**number**] | Relative days from now (negative for past, positive for future) | (optional) defaults to undefined|
| **filterCompletedAtEq** | [**string**] | Exact timestamp match | (optional) defaults to undefined|
| **filterCompletedAtNotEq** | [**string**] | Not equal to timestamp | (optional) defaults to undefined|
| **filterCompletedAtBefore** | [**string**] | Before this timestamp | (optional) defaults to undefined|
| **filterCompletedAtAfter** | [**string**] | After this timestamp | (optional) defaults to undefined|
| **filterCompletedAtGte** | [**string**] | Greater than or equal to timestamp | (optional) defaults to undefined|
| **filterCompletedAtLte** | [**string**] | Less than or equal to timestamp | (optional) defaults to undefined|
| **filterCompletedAtBetweenStart** | [**string**] | Start of time range (inclusive) | (optional) defaults to undefined|
| **filterCompletedAtBetweenEnd** | [**string**] | End of time range (inclusive) | (optional) defaults to undefined|
| **filterCompletedAtIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterCompletedAtRelativeDays** | [**number**] | Relative days from now (negative for past, positive for future) | (optional) defaults to undefined|
| **search** | [**string**] | Case-insensitive search over sweep instance ID and sweep configuration ID. | (optional) defaults to undefined|


### Return type

**V2ListSweepInstancesResponse**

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

# **sweepServiceListSweepInstances2**
> V2ListSweepInstancesResponse sweepServiceListSweepInstances2(sweepServiceListSweepInstances2Request)

List sweep instances for a sweep configuration

### Example

```typescript
import {
    SweepInstancesApi,
    Configuration,
    SweepServiceListSweepInstances2Request
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new SweepInstancesApi(configuration);

let sweepConfigurationId: string; //The ID of the sweep configuration to list instances for (default to undefined)
let sweepServiceListSweepInstances2Request: SweepServiceListSweepInstances2Request; //

const { status, data } = await apiInstance.sweepServiceListSweepInstances2(
    sweepConfigurationId,
    sweepServiceListSweepInstances2Request
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **sweepServiceListSweepInstances2Request** | **SweepServiceListSweepInstances2Request**|  | |
| **sweepConfigurationId** | [**string**] | The ID of the sweep configuration to list instances for | defaults to undefined|


### Return type

**V2ListSweepInstancesResponse**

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

# **sweepServiceSweepInstanceByID**
> V2SweepInstance sweepServiceSweepInstanceByID()

Get a single sweep instance by its ID

### Example

```typescript
import {
    SweepInstancesApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new SweepInstancesApi(configuration);

let id: string; //The ID of the sweep instance (default to undefined)

const { status, data } = await apiInstance.sweepServiceSweepInstanceByID(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The ID of the sweep instance | defaults to undefined|


### Return type

**V2SweepInstance**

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

