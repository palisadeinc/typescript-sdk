# SweepConfigurationsApi

All URIs are relative to *https://api.sandbox.palisade.co*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**sweepServiceCreateSweepConfiguration**](#sweepservicecreatesweepconfiguration) | **POST** /v2/workflows/sweep | Create sweep configuration|
|[**sweepServiceDeleteSweepConfiguration**](#sweepservicedeletesweepconfiguration) | **DELETE** /v2/workflows/sweep/{id} | Delete sweep configuration|
|[**sweepServiceDisableSweepConfiguration**](#sweepservicedisablesweepconfiguration) | **POST** /v2/workflows/sweep/{id}/disable | Disable sweep configuration|
|[**sweepServiceEnableSweepConfiguration**](#sweepserviceenablesweepconfiguration) | **POST** /v2/workflows/sweep/{id}/enable | Enable sweep configuration|
|[**sweepServiceGetSweepConfiguration**](#sweepservicegetsweepconfiguration) | **GET** /v2/workflows/sweep/{id} | Get sweep configuration|
|[**sweepServiceListSweepConfigurations**](#sweepservicelistsweepconfigurations) | **GET** /v2/workflows/sweep | List sweep configurations|
|[**sweepServiceListSweepConfigurations2**](#sweepservicelistsweepconfigurations2) | **POST** /v2/workflows/sweep:list | List sweep configurations|
|[**sweepServiceTriggerSweepConfiguration**](#sweepservicetriggersweepconfiguration) | **POST** /v2/workflows/sweep/{id}/trigger | Trigger a sweep configuration|
|[**sweepServiceUpdateSweepConfiguration**](#sweepserviceupdatesweepconfiguration) | **PUT** /v2/workflows/sweep/{id} | Update sweep configuration|

# **sweepServiceCreateSweepConfiguration**
> V2SweepConfiguration sweepServiceCreateSweepConfiguration(v2CreateSweepConfigurationRequest)

Create a new sweep configuration

### Example

```typescript
import {
    SweepConfigurationsApi,
    Configuration,
    V2CreateSweepConfigurationRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new SweepConfigurationsApi(configuration);

let v2CreateSweepConfigurationRequest: V2CreateSweepConfigurationRequest; //

const { status, data } = await apiInstance.sweepServiceCreateSweepConfiguration(
    v2CreateSweepConfigurationRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2CreateSweepConfigurationRequest** | **V2CreateSweepConfigurationRequest**|  | |


### Return type

**V2SweepConfiguration**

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

# **sweepServiceDeleteSweepConfiguration**
> object sweepServiceDeleteSweepConfiguration()

Delete a single sweep configuration based on its ID

### Example

```typescript
import {
    SweepConfigurationsApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new SweepConfigurationsApi(configuration);

let id: string; //The ID of the sweep configuration (default to undefined)

const { status, data } = await apiInstance.sweepServiceDeleteSweepConfiguration(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The ID of the sweep configuration | defaults to undefined|


### Return type

**object**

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

# **sweepServiceDisableSweepConfiguration**
> V2SweepConfiguration sweepServiceDisableSweepConfiguration()

Disable a single sweep configuration based on its ID

### Example

```typescript
import {
    SweepConfigurationsApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new SweepConfigurationsApi(configuration);

let id: string; //The ID of the sweep configuration (default to undefined)

const { status, data } = await apiInstance.sweepServiceDisableSweepConfiguration(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The ID of the sweep configuration | defaults to undefined|


### Return type

**V2SweepConfiguration**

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

# **sweepServiceEnableSweepConfiguration**
> V2SweepConfiguration sweepServiceEnableSweepConfiguration()

Enable a single sweep configuration based on its ID

### Example

```typescript
import {
    SweepConfigurationsApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new SweepConfigurationsApi(configuration);

let id: string; //The ID of the sweep configuration (default to undefined)

const { status, data } = await apiInstance.sweepServiceEnableSweepConfiguration(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The ID of the sweep configuration | defaults to undefined|


### Return type

**V2SweepConfiguration**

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

# **sweepServiceGetSweepConfiguration**
> V2SweepConfiguration sweepServiceGetSweepConfiguration()

Get a single sweep configuration based on its ID

### Example

```typescript
import {
    SweepConfigurationsApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new SweepConfigurationsApi(configuration);

let id: string; //The ID of the sweep configuration (default to undefined)

const { status, data } = await apiInstance.sweepServiceGetSweepConfiguration(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The ID of the sweep configuration | defaults to undefined|


### Return type

**V2SweepConfiguration**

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

# **sweepServiceListSweepConfigurations**
> V2ListSweepConfigurationsResponse sweepServiceListSweepConfigurations()

List sweep configurations

### Example

```typescript
import {
    SweepConfigurationsApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new SweepConfigurationsApi(configuration);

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
let filterNameEq: string; //Exact match (optional) (default to undefined)
let filterNameNotEq: string; //Not equal to (optional) (default to undefined)
let filterNameContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterNameStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterNameEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterNameIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterNameNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterNameIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterDescriptionEq: string; //Exact match (optional) (default to undefined)
let filterDescriptionNotEq: string; //Not equal to (optional) (default to undefined)
let filterDescriptionContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterDescriptionStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterDescriptionEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterDescriptionIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterDescriptionNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterDescriptionIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterBlockchainEq: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //Exact blockchain match (optional) (default to undefined)
let filterBlockchainNotEq: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //Exclude this blockchain (optional) (default to undefined)
let filterBlockchainIn: Array<'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'>; //Blockchain is in this list (optional) (default to undefined)
let filterBlockchainNotIn: Array<'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'>; //Blockchain is not in this list (optional) (default to undefined)
let filterSweepFrequency: 'SWEEP_FREQUENCY_HOURLY' | 'SWEEP_FREQUENCY_DAILY'; //Filter by sweep frequency (optional) (default to undefined)
let filterStatus: 'SWEEP_STATUS_ENABLED' | 'SWEEP_STATUS_DISABLED'; //Filter by sweep configuration status (optional) (default to undefined)
let filterSweepRunningEq: boolean; //Equals (optional) (default to undefined)
let filterSweepRunningIsNull: boolean; //Check if field is null (optional) (default to undefined)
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
let filterLastSweptEq: string; //Exact timestamp match (optional) (default to undefined)
let filterLastSweptNotEq: string; //Not equal to timestamp (optional) (default to undefined)
let filterLastSweptBefore: string; //Before this timestamp (optional) (default to undefined)
let filterLastSweptAfter: string; //After this timestamp (optional) (default to undefined)
let filterLastSweptGte: string; //Greater than or equal to timestamp (optional) (default to undefined)
let filterLastSweptLte: string; //Less than or equal to timestamp (optional) (default to undefined)
let filterLastSweptBetweenStart: string; //Start of time range (inclusive) (optional) (default to undefined)
let filterLastSweptBetweenEnd: string; //End of time range (inclusive) (optional) (default to undefined)
let filterLastSweptIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterLastSweptRelativeDays: number; //Relative days from now (negative for past, positive for future) (optional) (default to undefined)
let search: string; //Case-insensitive search over sweep configuration ID, name, and description. (optional) (default to undefined)

const { status, data } = await apiInstance.sweepServiceListSweepConfigurations(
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
    filterNameEq,
    filterNameNotEq,
    filterNameContains,
    filterNameStartsWith,
    filterNameEndsWith,
    filterNameIn,
    filterNameNotIn,
    filterNameIsNull,
    filterDescriptionEq,
    filterDescriptionNotEq,
    filterDescriptionContains,
    filterDescriptionStartsWith,
    filterDescriptionEndsWith,
    filterDescriptionIn,
    filterDescriptionNotIn,
    filterDescriptionIsNull,
    filterBlockchainEq,
    filterBlockchainNotEq,
    filterBlockchainIn,
    filterBlockchainNotIn,
    filterSweepFrequency,
    filterStatus,
    filterSweepRunningEq,
    filterSweepRunningIsNull,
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
    filterLastSweptEq,
    filterLastSweptNotEq,
    filterLastSweptBefore,
    filterLastSweptAfter,
    filterLastSweptGte,
    filterLastSweptLte,
    filterLastSweptBetweenStart,
    filterLastSweptBetweenEnd,
    filterLastSweptIsNull,
    filterLastSweptRelativeDays,
    search
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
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
| **filterNameEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterNameNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterNameContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterNameStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterNameEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterNameIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterNameNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterNameIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterDescriptionEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterDescriptionNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterDescriptionContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterDescriptionStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterDescriptionEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterDescriptionIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterDescriptionNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterDescriptionIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterBlockchainEq** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Exact blockchain match | (optional) defaults to undefined|
| **filterBlockchainNotEq** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Exclude this blockchain | (optional) defaults to undefined|
| **filterBlockchainIn** | **Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Blockchain is in this list | (optional) defaults to undefined|
| **filterBlockchainNotIn** | **Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Blockchain is not in this list | (optional) defaults to undefined|
| **filterSweepFrequency** | [**&#39;SWEEP_FREQUENCY_HOURLY&#39; | &#39;SWEEP_FREQUENCY_DAILY&#39;**]**Array<&#39;SWEEP_FREQUENCY_HOURLY&#39; &#124; &#39;SWEEP_FREQUENCY_DAILY&#39;>** | Filter by sweep frequency | (optional) defaults to undefined|
| **filterStatus** | [**&#39;SWEEP_STATUS_ENABLED&#39; | &#39;SWEEP_STATUS_DISABLED&#39;**]**Array<&#39;SWEEP_STATUS_ENABLED&#39; &#124; &#39;SWEEP_STATUS_DISABLED&#39;>** | Filter by sweep configuration status | (optional) defaults to undefined|
| **filterSweepRunningEq** | [**boolean**] | Equals | (optional) defaults to undefined|
| **filterSweepRunningIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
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
| **filterLastSweptEq** | [**string**] | Exact timestamp match | (optional) defaults to undefined|
| **filterLastSweptNotEq** | [**string**] | Not equal to timestamp | (optional) defaults to undefined|
| **filterLastSweptBefore** | [**string**] | Before this timestamp | (optional) defaults to undefined|
| **filterLastSweptAfter** | [**string**] | After this timestamp | (optional) defaults to undefined|
| **filterLastSweptGte** | [**string**] | Greater than or equal to timestamp | (optional) defaults to undefined|
| **filterLastSweptLte** | [**string**] | Less than or equal to timestamp | (optional) defaults to undefined|
| **filterLastSweptBetweenStart** | [**string**] | Start of time range (inclusive) | (optional) defaults to undefined|
| **filterLastSweptBetweenEnd** | [**string**] | End of time range (inclusive) | (optional) defaults to undefined|
| **filterLastSweptIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterLastSweptRelativeDays** | [**number**] | Relative days from now (negative for past, positive for future) | (optional) defaults to undefined|
| **search** | [**string**] | Case-insensitive search over sweep configuration ID, name, and description. | (optional) defaults to undefined|


### Return type

**V2ListSweepConfigurationsResponse**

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

# **sweepServiceListSweepConfigurations2**
> V2ListSweepConfigurationsResponse sweepServiceListSweepConfigurations2(v2ListSweepConfigurationsRequest)

List sweep configurations

### Example

```typescript
import {
    SweepConfigurationsApi,
    Configuration,
    V2ListSweepConfigurationsRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new SweepConfigurationsApi(configuration);

let v2ListSweepConfigurationsRequest: V2ListSweepConfigurationsRequest; //

const { status, data } = await apiInstance.sweepServiceListSweepConfigurations2(
    v2ListSweepConfigurationsRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2ListSweepConfigurationsRequest** | **V2ListSweepConfigurationsRequest**|  | |


### Return type

**V2ListSweepConfigurationsResponse**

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

# **sweepServiceTriggerSweepConfiguration**
> object sweepServiceTriggerSweepConfiguration()

Manually trigger a single sweep configuration based on its ID

### Example

```typescript
import {
    SweepConfigurationsApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new SweepConfigurationsApi(configuration);

let id: string; //The ID of the sweep configuration (default to undefined)

const { status, data } = await apiInstance.sweepServiceTriggerSweepConfiguration(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The ID of the sweep configuration | defaults to undefined|


### Return type

**object**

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

# **sweepServiceUpdateSweepConfiguration**
> V2SweepConfiguration sweepServiceUpdateSweepConfiguration(sweepServiceUpdateSweepConfigurationRequest)

Update an existing sweep configuration

### Example

```typescript
import {
    SweepConfigurationsApi,
    Configuration,
    SweepServiceUpdateSweepConfigurationRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new SweepConfigurationsApi(configuration);

let id: string; //The ID of the sweep configuration to update (default to undefined)
let sweepServiceUpdateSweepConfigurationRequest: SweepServiceUpdateSweepConfigurationRequest; //

const { status, data } = await apiInstance.sweepServiceUpdateSweepConfiguration(
    id,
    sweepServiceUpdateSweepConfigurationRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **sweepServiceUpdateSweepConfigurationRequest** | **SweepServiceUpdateSweepConfigurationRequest**|  | |
| **id** | [**string**] | The ID of the sweep configuration to update | defaults to undefined|


### Return type

**V2SweepConfiguration**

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

