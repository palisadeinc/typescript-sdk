# APICredentialsApi

All URIs are relative to *https://api.sandbox.palisade.co*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**credentialServiceCreateCredential**](#credentialservicecreatecredential) | **POST** /v2/credentials | Create credentials|
|[**credentialServiceDeleteCredential**](#credentialservicedeletecredential) | **DELETE** /v2/credentials/{id} | Delete credential|
|[**credentialServiceExchangeCredential**](#credentialserviceexchangecredential) | **POST** /v2/credentials/oauth/token | Client credentials exchange|
|[**credentialServiceGetCredential**](#credentialservicegetcredential) | **GET** /v2/credentials/{id} | Get credentials|
|[**credentialServiceGetCredentialInfo**](#credentialservicegetcredentialinfo) | **GET** /v2/credentials/{id}/info | Get credential info |
|[**credentialServiceListCredentialInfo**](#credentialservicelistcredentialinfo) | **GET** /v2/credentials/info | List all credential info|
|[**credentialServiceListCredentials**](#credentialservicelistcredentials) | **GET** /v2/credentials | List all credentials|
|[**credentialServiceListCredentials2**](#credentialservicelistcredentials2) | **POST** /v2/credentials:list | List all credentials|
|[**credentialServiceListVariants**](#credentialservicelistvariants) | **GET** /v2/credentials/permissions | List available permissions|
|[**credentialServiceUpdateCredentialActiveStatus**](#credentialserviceupdatecredentialactivestatus) | **PUT** /v2/credentials/{id}/active | Update credential active status|
|[**credentialServiceUpdateCredentialPermissions**](#credentialserviceupdatecredentialpermissions) | **PUT** /v2/credentials/{id}/permissions | Update credential permissions|

# **credentialServiceCreateCredential**
> V2Credential credentialServiceCreateCredential(v2CreateCredentialRequest)

Create a set of API credentials

### Example

```typescript
import {
    APICredentialsApi,
    Configuration,
    V2CreateCredentialRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new APICredentialsApi(configuration);

let v2CreateCredentialRequest: V2CreateCredentialRequest; //

const { status, data } = await apiInstance.credentialServiceCreateCredential(
    v2CreateCredentialRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2CreateCredentialRequest** | **V2CreateCredentialRequest**|  | |


### Return type

**V2Credential**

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

# **credentialServiceDeleteCredential**
> object credentialServiceDeleteCredential()

Delete a specific set of API credentials

### Example

```typescript
import {
    APICredentialsApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new APICredentialsApi(configuration);

let id: string; //The credential ID (default to undefined)

const { status, data } = await apiInstance.credentialServiceDeleteCredential(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The credential ID | defaults to undefined|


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

# **credentialServiceExchangeCredential**
> V2ExchangeCredentialResponse credentialServiceExchangeCredential(v2ExchangeCredentialRequest)

OAuth client credentials exchange for access token

### Example

```typescript
import {
    APICredentialsApi,
    Configuration,
    V2ExchangeCredentialRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new APICredentialsApi(configuration);

let v2ExchangeCredentialRequest: V2ExchangeCredentialRequest; //

const { status, data } = await apiInstance.credentialServiceExchangeCredential(
    v2ExchangeCredentialRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2ExchangeCredentialRequest** | **V2ExchangeCredentialRequest**|  | |


### Return type

**V2ExchangeCredentialResponse**

### Authorization

No authorization required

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

# **credentialServiceGetCredential**
> V2Credential credentialServiceGetCredential()

Get a set of API credentials by ID

### Example

```typescript
import {
    APICredentialsApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new APICredentialsApi(configuration);

let id: string; //The credential ID (default to undefined)

const { status, data } = await apiInstance.credentialServiceGetCredential(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The credential ID | defaults to undefined|


### Return type

**V2Credential**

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

# **credentialServiceGetCredentialInfo**
> V2CredentialInfo credentialServiceGetCredentialInfo()

Get a set of API credential info by ID

### Example

```typescript
import {
    APICredentialsApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new APICredentialsApi(configuration);

let id: string; //The credential ID (default to undefined)

const { status, data } = await apiInstance.credentialServiceGetCredentialInfo(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The credential ID | defaults to undefined|


### Return type

**V2CredentialInfo**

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

# **credentialServiceListCredentialInfo**
> Array<V2CredentialInfo> credentialServiceListCredentialInfo()

List all credential info

### Example

```typescript
import {
    APICredentialsApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new APICredentialsApi(configuration);

const { status, data } = await apiInstance.credentialServiceListCredentialInfo();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<V2CredentialInfo>**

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

# **credentialServiceListCredentials**
> V2ListCredentialsResponse credentialServiceListCredentials()

List all credentials

### Example

```typescript
import {
    APICredentialsApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new APICredentialsApi(configuration);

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
let filterClientIdEq: string; //Exact match (optional) (default to undefined)
let filterClientIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterClientIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterClientIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterClientIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterClientIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterClientIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterClientIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterCategory: 'CONTROLS' | 'WALLETS' | 'TRANSACTIONS' | 'AUDIT'; //Filter by credential category (optional) (default to undefined)
let filterStatus: 'CREATED' | 'ENABLED' | 'DISABLED' | 'REJECTED' | 'DELETED' | 'ERROR' | 'CREATION_APPROVAL_PENDING' | 'CREATION_APPROVAL_COMPLETE' | 'DELETION_APPROVAL_PENDING' | 'DELETION_APPROVAL_COMPLETE' | 'ENABLE_APPROVAL_PENDING' | 'ENABLE_APPROVAL_COMPLETE' | 'DISABLE_APPROVAL_PENDING' | 'DISABLE_APPROVAL_COMPLETE' | 'MODIFICATION_APPROVAL_PENDING' | 'MODIFICATION_APPROVAL_COMPLETE'; //Filter by credential status (optional) (default to undefined)
let filterActiveEq: boolean; //Equals (optional) (default to undefined)
let filterActiveIsNull: boolean; //Check if field is null (optional) (default to undefined)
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
let search: string; //Case-insensitive search over non-secret credential metadata: ID, name, description, and client ID. (optional) (default to undefined)

const { status, data } = await apiInstance.credentialServiceListCredentials(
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
    filterClientIdEq,
    filterClientIdNotEq,
    filterClientIdContains,
    filterClientIdStartsWith,
    filterClientIdEndsWith,
    filterClientIdIn,
    filterClientIdNotIn,
    filterClientIdIsNull,
    filterCategory,
    filterStatus,
    filterActiveEq,
    filterActiveIsNull,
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
| **filterClientIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterClientIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterClientIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterClientIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterClientIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterClientIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterClientIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterClientIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterCategory** | [**&#39;CONTROLS&#39; | &#39;WALLETS&#39; | &#39;TRANSACTIONS&#39; | &#39;AUDIT&#39;**]**Array<&#39;CONTROLS&#39; &#124; &#39;WALLETS&#39; &#124; &#39;TRANSACTIONS&#39; &#124; &#39;AUDIT&#39;>** | Filter by credential category | (optional) defaults to undefined|
| **filterStatus** | [**&#39;CREATED&#39; | &#39;ENABLED&#39; | &#39;DISABLED&#39; | &#39;REJECTED&#39; | &#39;DELETED&#39; | &#39;ERROR&#39; | &#39;CREATION_APPROVAL_PENDING&#39; | &#39;CREATION_APPROVAL_COMPLETE&#39; | &#39;DELETION_APPROVAL_PENDING&#39; | &#39;DELETION_APPROVAL_COMPLETE&#39; | &#39;ENABLE_APPROVAL_PENDING&#39; | &#39;ENABLE_APPROVAL_COMPLETE&#39; | &#39;DISABLE_APPROVAL_PENDING&#39; | &#39;DISABLE_APPROVAL_COMPLETE&#39; | &#39;MODIFICATION_APPROVAL_PENDING&#39; | &#39;MODIFICATION_APPROVAL_COMPLETE&#39;**]**Array<&#39;CREATED&#39; &#124; &#39;ENABLED&#39; &#124; &#39;DISABLED&#39; &#124; &#39;REJECTED&#39; &#124; &#39;DELETED&#39; &#124; &#39;ERROR&#39; &#124; &#39;CREATION_APPROVAL_PENDING&#39; &#124; &#39;CREATION_APPROVAL_COMPLETE&#39; &#124; &#39;DELETION_APPROVAL_PENDING&#39; &#124; &#39;DELETION_APPROVAL_COMPLETE&#39; &#124; &#39;ENABLE_APPROVAL_PENDING&#39; &#124; &#39;ENABLE_APPROVAL_COMPLETE&#39; &#124; &#39;DISABLE_APPROVAL_PENDING&#39; &#124; &#39;DISABLE_APPROVAL_COMPLETE&#39; &#124; &#39;MODIFICATION_APPROVAL_PENDING&#39; &#124; &#39;MODIFICATION_APPROVAL_COMPLETE&#39;>** | Filter by credential status | (optional) defaults to undefined|
| **filterActiveEq** | [**boolean**] | Equals | (optional) defaults to undefined|
| **filterActiveIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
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
| **search** | [**string**] | Case-insensitive search over non-secret credential metadata: ID, name, description, and client ID. | (optional) defaults to undefined|


### Return type

**V2ListCredentialsResponse**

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

# **credentialServiceListCredentials2**
> V2ListCredentialsResponse credentialServiceListCredentials2(v2ListCredentialsRequest)

List all credentials

### Example

```typescript
import {
    APICredentialsApi,
    Configuration,
    V2ListCredentialsRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new APICredentialsApi(configuration);

let v2ListCredentialsRequest: V2ListCredentialsRequest; //

const { status, data } = await apiInstance.credentialServiceListCredentials2(
    v2ListCredentialsRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2ListCredentialsRequest** | **V2ListCredentialsRequest**|  | |


### Return type

**V2ListCredentialsResponse**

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

# **credentialServiceListVariants**
> V2ListVariantsResponse credentialServiceListVariants()

List available permissions for the use with API credentials

### Example

```typescript
import {
    APICredentialsApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new APICredentialsApi(configuration);

const { status, data } = await apiInstance.credentialServiceListVariants();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**V2ListVariantsResponse**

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

# **credentialServiceUpdateCredentialActiveStatus**
> V2Credential credentialServiceUpdateCredentialActiveStatus(credentialServiceUpdateCredentialActiveStatusRequest)

Update the active status on a specific set of API credentials

### Example

```typescript
import {
    APICredentialsApi,
    Configuration,
    CredentialServiceUpdateCredentialActiveStatusRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new APICredentialsApi(configuration);

let id: string; //The credential ID (default to undefined)
let credentialServiceUpdateCredentialActiveStatusRequest: CredentialServiceUpdateCredentialActiveStatusRequest; //

const { status, data } = await apiInstance.credentialServiceUpdateCredentialActiveStatus(
    id,
    credentialServiceUpdateCredentialActiveStatusRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **credentialServiceUpdateCredentialActiveStatusRequest** | **CredentialServiceUpdateCredentialActiveStatusRequest**|  | |
| **id** | [**string**] | The credential ID | defaults to undefined|


### Return type

**V2Credential**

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

# **credentialServiceUpdateCredentialPermissions**
> V2Credential credentialServiceUpdateCredentialPermissions(credentialServiceUpdateCredentialPermissionsRequest)

Update the permissions set on a specific set of API credentials

### Example

```typescript
import {
    APICredentialsApi,
    Configuration,
    CredentialServiceUpdateCredentialPermissionsRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new APICredentialsApi(configuration);

let id: string; //The credential ID (default to undefined)
let credentialServiceUpdateCredentialPermissionsRequest: CredentialServiceUpdateCredentialPermissionsRequest; //

const { status, data } = await apiInstance.credentialServiceUpdateCredentialPermissions(
    id,
    credentialServiceUpdateCredentialPermissionsRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **credentialServiceUpdateCredentialPermissionsRequest** | **CredentialServiceUpdateCredentialPermissionsRequest**|  | |
| **id** | [**string**] | The credential ID | defaults to undefined|


### Return type

**V2Credential**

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

