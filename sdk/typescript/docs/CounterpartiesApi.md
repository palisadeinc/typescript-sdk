# CounterpartiesApi

All URIs are relative to *https://api.sandbox.palisade.co*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**counterpartyServiceCreateCounterparty**](#counterpartyservicecreatecounterparty) | **POST** /v2/counterparties | Create counterparties|
|[**counterpartyServiceDeleteCounterparty**](#counterpartyservicedeletecounterparty) | **DELETE** /v2/counterparties/{id} | Delete counterparties|
|[**counterpartyServiceGetCounterparty**](#counterpartyservicegetcounterparty) | **GET** /v2/counterparties/{id} | Get counterparties|
|[**counterpartyServiceListCounterparties**](#counterpartyservicelistcounterparties) | **GET** /v2/counterparties | List counterparties|
|[**counterpartyServiceListCounterparties2**](#counterpartyservicelistcounterparties2) | **POST** /v2/counterparties:list | List counterparties|
|[**counterpartyServiceUpdateCounterparty**](#counterpartyserviceupdatecounterparty) | **PUT** /v2/counterparties/{id} | Update counterparties|

# **counterpartyServiceCreateCounterparty**
> V2Counterparty counterpartyServiceCreateCounterparty(v2CreateCounterpartyRequest)

Create a new counterparty

### Example

```typescript
import {
    CounterpartiesApi,
    Configuration,
    V2CreateCounterpartyRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CounterpartiesApi(configuration);

let v2CreateCounterpartyRequest: V2CreateCounterpartyRequest; //

const { status, data } = await apiInstance.counterpartyServiceCreateCounterparty(
    v2CreateCounterpartyRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2CreateCounterpartyRequest** | **V2CreateCounterpartyRequest**|  | |


### Return type

**V2Counterparty**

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

# **counterpartyServiceDeleteCounterparty**
> object counterpartyServiceDeleteCounterparty()

Delete a counterparty

### Example

```typescript
import {
    CounterpartiesApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CounterpartiesApi(configuration);

let id: string; //The counterparty ID (default to undefined)

const { status, data } = await apiInstance.counterpartyServiceDeleteCounterparty(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The counterparty ID | defaults to undefined|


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

# **counterpartyServiceGetCounterparty**
> V2Counterparty counterpartyServiceGetCounterparty()

Get a counterparty

### Example

```typescript
import {
    CounterpartiesApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CounterpartiesApi(configuration);

let id: string; //The counterparty ID (default to undefined)

const { status, data } = await apiInstance.counterpartyServiceGetCounterparty(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The counterparty ID | defaults to undefined|


### Return type

**V2Counterparty**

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

# **counterpartyServiceListCounterparties**
> V2ListCounterpartiesResponse counterpartyServiceListCounterparties()

List counterparties

### Example

```typescript
import {
    CounterpartiesApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CounterpartiesApi(configuration);

let pageSize: number; //The number of results to return per page (default 50, max 1000) (optional) (default to undefined)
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
let filterType: 'ORGANIZATION' | 'INDIVIDUAL' | 'DAPP'; //Filter by counterparty type (optional) (default to undefined)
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
let search: string; //Case-insensitive search over counterparty ID, name, description, and counterparty details. (optional) (default to undefined)

const { status, data } = await apiInstance.counterpartyServiceListCounterparties(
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
    filterType,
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
    search
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **pageSize** | [**number**] | The number of results to return per page (default 50, max 1000) | (optional) defaults to undefined|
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
| **filterType** | [**&#39;ORGANIZATION&#39; | &#39;INDIVIDUAL&#39; | &#39;DAPP&#39;**]**Array<&#39;ORGANIZATION&#39; &#124; &#39;INDIVIDUAL&#39; &#124; &#39;DAPP&#39;>** | Filter by counterparty type | (optional) defaults to undefined|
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
| **search** | [**string**] | Case-insensitive search over counterparty ID, name, description, and counterparty details. | (optional) defaults to undefined|


### Return type

**V2ListCounterpartiesResponse**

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

# **counterpartyServiceListCounterparties2**
> V2ListCounterpartiesResponse counterpartyServiceListCounterparties2(v2ListCounterpartiesRequest)

List counterparties

### Example

```typescript
import {
    CounterpartiesApi,
    Configuration,
    V2ListCounterpartiesRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CounterpartiesApi(configuration);

let v2ListCounterpartiesRequest: V2ListCounterpartiesRequest; //

const { status, data } = await apiInstance.counterpartyServiceListCounterparties2(
    v2ListCounterpartiesRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2ListCounterpartiesRequest** | **V2ListCounterpartiesRequest**|  | |


### Return type

**V2ListCounterpartiesResponse**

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

# **counterpartyServiceUpdateCounterparty**
> V2Counterparty counterpartyServiceUpdateCounterparty(counterpartyServiceUpdateCounterpartyRequest)

Update a counterparty

### Example

```typescript
import {
    CounterpartiesApi,
    Configuration,
    CounterpartyServiceUpdateCounterpartyRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CounterpartiesApi(configuration);

let id: string; //The counterparty ID (default to undefined)
let counterpartyServiceUpdateCounterpartyRequest: CounterpartyServiceUpdateCounterpartyRequest; //

const { status, data } = await apiInstance.counterpartyServiceUpdateCounterparty(
    id,
    counterpartyServiceUpdateCounterpartyRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **counterpartyServiceUpdateCounterpartyRequest** | **CounterpartyServiceUpdateCounterpartyRequest**|  | |
| **id** | [**string**] | The counterparty ID | defaults to undefined|


### Return type

**V2Counterparty**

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

