# WebhooksApi

All URIs are relative to *https://api.sandbox.palisade.co*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**webhookServiceCreateSubscriptions**](#webhookservicecreatesubscriptions) | **POST** /v2/webhooks/{webhookId}/subscriptions | Create webhook subscriptions|
|[**webhookServiceCreateWebhook**](#webhookservicecreatewebhook) | **POST** /v2/webhooks | Create webhooks|
|[**webhookServiceDeleteSubscription**](#webhookservicedeletesubscription) | **DELETE** /v2/webhooks/{webhookId}/subscriptions/{subscriptionId} | Delete subscriptions|
|[**webhookServiceDeleteWebhook**](#webhookservicedeletewebhook) | **DELETE** /v2/webhooks/{id} | Delete webhooks|
|[**webhookServiceGetSubscription**](#webhookservicegetsubscription) | **GET** /v2/webhooks/{webhookId}/subscriptions/{subscriptionId} | Get subscriptions|
|[**webhookServiceGetWebhook**](#webhookservicegetwebhook) | **GET** /v2/webhooks/{id} | Get webhooks|
|[**webhookServiceListSubscriptions**](#webhookservicelistsubscriptions) | **GET** /v2/webhooks/{webhookId}/subscriptions | List subscriptions|
|[**webhookServiceListSubscriptions2**](#webhookservicelistsubscriptions2) | **POST** /v2/webhooks/{webhookId}/subscriptions:list | List subscriptions|
|[**webhookServiceListWebhooks**](#webhookservicelistwebhooks) | **GET** /v2/webhooks | List webhooks|
|[**webhookServiceListWebhooks2**](#webhookservicelistwebhooks2) | **POST** /v2/webhooks:list | List webhooks|

# **webhookServiceCreateSubscriptions**
> Array<V2Subscription> webhookServiceCreateSubscriptions(v2SubscriptionConfig)

Create one or more new webhook subscription

### Example

```typescript
import {
    WebhooksApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WebhooksApi(configuration);

let webhookId: string; //The webhook ID (default to undefined)
let v2SubscriptionConfig: Array<V2SubscriptionConfig>; //

const { status, data } = await apiInstance.webhookServiceCreateSubscriptions(
    webhookId,
    v2SubscriptionConfig
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2SubscriptionConfig** | **Array<V2SubscriptionConfig>**|  | |
| **webhookId** | [**string**] | The webhook ID | defaults to undefined|


### Return type

**Array<V2Subscription>**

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

# **webhookServiceCreateWebhook**
> V2Webhook webhookServiceCreateWebhook(v2CreateWebhookRequest)

Create a new webhook

### Example

```typescript
import {
    WebhooksApi,
    Configuration,
    V2CreateWebhookRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WebhooksApi(configuration);

let v2CreateWebhookRequest: V2CreateWebhookRequest; //

const { status, data } = await apiInstance.webhookServiceCreateWebhook(
    v2CreateWebhookRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2CreateWebhookRequest** | **V2CreateWebhookRequest**|  | |


### Return type

**V2Webhook**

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

# **webhookServiceDeleteSubscription**
> object webhookServiceDeleteSubscription()

Delete a single subscription based on its ID

### Example

```typescript
import {
    WebhooksApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WebhooksApi(configuration);

let webhookId: string; //The webhook ID (default to undefined)
let subscriptionId: string; //The subscription ID (default to undefined)

const { status, data } = await apiInstance.webhookServiceDeleteSubscription(
    webhookId,
    subscriptionId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **webhookId** | [**string**] | The webhook ID | defaults to undefined|
| **subscriptionId** | [**string**] | The subscription ID | defaults to undefined|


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

# **webhookServiceDeleteWebhook**
> object webhookServiceDeleteWebhook()

Delete a single webhook based on its ID

### Example

```typescript
import {
    WebhooksApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WebhooksApi(configuration);

let id: string; //The webhook ID (default to undefined)

const { status, data } = await apiInstance.webhookServiceDeleteWebhook(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The webhook ID | defaults to undefined|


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

# **webhookServiceGetSubscription**
> V2Subscription webhookServiceGetSubscription()

Get a single subscription based on its ID

### Example

```typescript
import {
    WebhooksApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WebhooksApi(configuration);

let webhookId: string; //The webhook ID (default to undefined)
let subscriptionId: string; //The subscription ID (default to undefined)

const { status, data } = await apiInstance.webhookServiceGetSubscription(
    webhookId,
    subscriptionId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **webhookId** | [**string**] | The webhook ID | defaults to undefined|
| **subscriptionId** | [**string**] | The subscription ID | defaults to undefined|


### Return type

**V2Subscription**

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

# **webhookServiceGetWebhook**
> V2Webhook webhookServiceGetWebhook()

Get a single webhook based on its ID

### Example

```typescript
import {
    WebhooksApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WebhooksApi(configuration);

let id: string; //The webhook ID (default to undefined)

const { status, data } = await apiInstance.webhookServiceGetWebhook(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The webhook ID | defaults to undefined|


### Return type

**V2Webhook**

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

# **webhookServiceListSubscriptions**
> V2ListSubscriptionsResponse webhookServiceListSubscriptions()

List subscriptions

### Example

```typescript
import {
    WebhooksApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WebhooksApi(configuration);

let webhookId: string; //The webhook ID (default to undefined)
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
let filterWebhookIdEq: string; //Exact match (optional) (default to undefined)
let filterWebhookIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterWebhookIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterWebhookIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterWebhookIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterWebhookIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterWebhookIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterWebhookIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterDomain: 'TRANSACTION' | 'WALLET' | 'APPROVAL'; //Filter by subscription domain (optional) (default to undefined)
let filterScope: 'ORG'; //Filter by subscription scope (optional) (default to undefined)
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
let search: string; //Case-insensitive search over subscription ID and webhook ID. (optional) (default to undefined)

const { status, data } = await apiInstance.webhookServiceListSubscriptions(
    webhookId,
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
    filterWebhookIdEq,
    filterWebhookIdNotEq,
    filterWebhookIdContains,
    filterWebhookIdStartsWith,
    filterWebhookIdEndsWith,
    filterWebhookIdIn,
    filterWebhookIdNotIn,
    filterWebhookIdIsNull,
    filterDomain,
    filterScope,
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
| **webhookId** | [**string**] | The webhook ID | defaults to undefined|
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
| **filterWebhookIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterWebhookIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterWebhookIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterWebhookIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterWebhookIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterWebhookIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterWebhookIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterWebhookIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterDomain** | [**&#39;TRANSACTION&#39; | &#39;WALLET&#39; | &#39;APPROVAL&#39;**]**Array<&#39;TRANSACTION&#39; &#124; &#39;WALLET&#39; &#124; &#39;APPROVAL&#39;>** | Filter by subscription domain | (optional) defaults to undefined|
| **filterScope** | [**&#39;ORG&#39;**]**Array<&#39;ORG&#39;>** | Filter by subscription scope | (optional) defaults to undefined|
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
| **search** | [**string**] | Case-insensitive search over subscription ID and webhook ID. | (optional) defaults to undefined|


### Return type

**V2ListSubscriptionsResponse**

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

# **webhookServiceListSubscriptions2**
> V2ListSubscriptionsResponse webhookServiceListSubscriptions2(webhookServiceListSubscriptions2Request)

List subscriptions

### Example

```typescript
import {
    WebhooksApi,
    Configuration,
    WebhookServiceListSubscriptions2Request
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WebhooksApi(configuration);

let webhookId: string; //The webhook ID (default to undefined)
let webhookServiceListSubscriptions2Request: WebhookServiceListSubscriptions2Request; //

const { status, data } = await apiInstance.webhookServiceListSubscriptions2(
    webhookId,
    webhookServiceListSubscriptions2Request
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **webhookServiceListSubscriptions2Request** | **WebhookServiceListSubscriptions2Request**|  | |
| **webhookId** | [**string**] | The webhook ID | defaults to undefined|


### Return type

**V2ListSubscriptionsResponse**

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

# **webhookServiceListWebhooks**
> V2ListWebhooksResponse webhookServiceListWebhooks()

List webhooks

### Example

```typescript
import {
    WebhooksApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WebhooksApi(configuration);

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
let filterEndpointEq: string; //Exact match (optional) (default to undefined)
let filterEndpointNotEq: string; //Not equal to (optional) (default to undefined)
let filterEndpointContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterEndpointStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterEndpointEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterEndpointIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterEndpointNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterEndpointIsNull: boolean; //Check if field is null (optional) (default to undefined)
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
let filterLastSuccessEq: string; //Exact timestamp match (optional) (default to undefined)
let filterLastSuccessNotEq: string; //Not equal to timestamp (optional) (default to undefined)
let filterLastSuccessBefore: string; //Before this timestamp (optional) (default to undefined)
let filterLastSuccessAfter: string; //After this timestamp (optional) (default to undefined)
let filterLastSuccessGte: string; //Greater than or equal to timestamp (optional) (default to undefined)
let filterLastSuccessLte: string; //Less than or equal to timestamp (optional) (default to undefined)
let filterLastSuccessBetweenStart: string; //Start of time range (inclusive) (optional) (default to undefined)
let filterLastSuccessBetweenEnd: string; //End of time range (inclusive) (optional) (default to undefined)
let filterLastSuccessIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterLastSuccessRelativeDays: number; //Relative days from now (negative for past, positive for future) (optional) (default to undefined)
let filterLastFailureEq: string; //Exact timestamp match (optional) (default to undefined)
let filterLastFailureNotEq: string; //Not equal to timestamp (optional) (default to undefined)
let filterLastFailureBefore: string; //Before this timestamp (optional) (default to undefined)
let filterLastFailureAfter: string; //After this timestamp (optional) (default to undefined)
let filterLastFailureGte: string; //Greater than or equal to timestamp (optional) (default to undefined)
let filterLastFailureLte: string; //Less than or equal to timestamp (optional) (default to undefined)
let filterLastFailureBetweenStart: string; //Start of time range (inclusive) (optional) (default to undefined)
let filterLastFailureBetweenEnd: string; //End of time range (inclusive) (optional) (default to undefined)
let filterLastFailureIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterLastFailureRelativeDays: number; //Relative days from now (negative for past, positive for future) (optional) (default to undefined)
let search: string; //Case-insensitive search over webhook ID, name, description, and endpoint. (optional) (default to undefined)

const { status, data } = await apiInstance.webhookServiceListWebhooks(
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
    filterEndpointEq,
    filterEndpointNotEq,
    filterEndpointContains,
    filterEndpointStartsWith,
    filterEndpointEndsWith,
    filterEndpointIn,
    filterEndpointNotIn,
    filterEndpointIsNull,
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
    filterLastSuccessEq,
    filterLastSuccessNotEq,
    filterLastSuccessBefore,
    filterLastSuccessAfter,
    filterLastSuccessGte,
    filterLastSuccessLte,
    filterLastSuccessBetweenStart,
    filterLastSuccessBetweenEnd,
    filterLastSuccessIsNull,
    filterLastSuccessRelativeDays,
    filterLastFailureEq,
    filterLastFailureNotEq,
    filterLastFailureBefore,
    filterLastFailureAfter,
    filterLastFailureGte,
    filterLastFailureLte,
    filterLastFailureBetweenStart,
    filterLastFailureBetweenEnd,
    filterLastFailureIsNull,
    filterLastFailureRelativeDays,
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
| **filterEndpointEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterEndpointNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterEndpointContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterEndpointStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterEndpointEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterEndpointIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterEndpointNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterEndpointIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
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
| **filterLastSuccessEq** | [**string**] | Exact timestamp match | (optional) defaults to undefined|
| **filterLastSuccessNotEq** | [**string**] | Not equal to timestamp | (optional) defaults to undefined|
| **filterLastSuccessBefore** | [**string**] | Before this timestamp | (optional) defaults to undefined|
| **filterLastSuccessAfter** | [**string**] | After this timestamp | (optional) defaults to undefined|
| **filterLastSuccessGte** | [**string**] | Greater than or equal to timestamp | (optional) defaults to undefined|
| **filterLastSuccessLte** | [**string**] | Less than or equal to timestamp | (optional) defaults to undefined|
| **filterLastSuccessBetweenStart** | [**string**] | Start of time range (inclusive) | (optional) defaults to undefined|
| **filterLastSuccessBetweenEnd** | [**string**] | End of time range (inclusive) | (optional) defaults to undefined|
| **filterLastSuccessIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterLastSuccessRelativeDays** | [**number**] | Relative days from now (negative for past, positive for future) | (optional) defaults to undefined|
| **filterLastFailureEq** | [**string**] | Exact timestamp match | (optional) defaults to undefined|
| **filterLastFailureNotEq** | [**string**] | Not equal to timestamp | (optional) defaults to undefined|
| **filterLastFailureBefore** | [**string**] | Before this timestamp | (optional) defaults to undefined|
| **filterLastFailureAfter** | [**string**] | After this timestamp | (optional) defaults to undefined|
| **filterLastFailureGte** | [**string**] | Greater than or equal to timestamp | (optional) defaults to undefined|
| **filterLastFailureLte** | [**string**] | Less than or equal to timestamp | (optional) defaults to undefined|
| **filterLastFailureBetweenStart** | [**string**] | Start of time range (inclusive) | (optional) defaults to undefined|
| **filterLastFailureBetweenEnd** | [**string**] | End of time range (inclusive) | (optional) defaults to undefined|
| **filterLastFailureIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterLastFailureRelativeDays** | [**number**] | Relative days from now (negative for past, positive for future) | (optional) defaults to undefined|
| **search** | [**string**] | Case-insensitive search over webhook ID, name, description, and endpoint. | (optional) defaults to undefined|


### Return type

**V2ListWebhooksResponse**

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

# **webhookServiceListWebhooks2**
> V2ListWebhooksResponse webhookServiceListWebhooks2(v2ListWebhooksRequest)

List webhooks

### Example

```typescript
import {
    WebhooksApi,
    Configuration,
    V2ListWebhooksRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WebhooksApi(configuration);

let v2ListWebhooksRequest: V2ListWebhooksRequest; //

const { status, data } = await apiInstance.webhookServiceListWebhooks2(
    v2ListWebhooksRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2ListWebhooksRequest** | **V2ListWebhooksRequest**|  | |


### Return type

**V2ListWebhooksResponse**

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

