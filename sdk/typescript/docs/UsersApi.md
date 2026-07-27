# UsersApi

All URIs are relative to *https://api.sandbox.palisade.co*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**accountServiceCreateUser**](#accountservicecreateuser) | **POST** /v2/users | Create a user|
|[**accountServiceDeleteUser**](#accountservicedeleteuser) | **DELETE** /v2/users/{id} | Delete users|
|[**accountServiceDeleteUserAuthMethods**](#accountservicedeleteuserauthmethods) | **DELETE** /v2/users/{id}/mfa | Delete authentication methods|
|[**accountServiceGetUser**](#accountservicegetuser) | **GET** /v2/users/{id} | Get user|
|[**accountServiceGetUserInfo**](#accountservicegetuserinfo) | **GET** /v2/users/{id}/info | Get user info|
|[**accountServiceListUserAuthMethods**](#accountservicelistuserauthmethods) | **GET** /v2/users/{id}/mfa | List authentication methods|
|[**accountServiceListUserInfo**](#accountservicelistuserinfo) | **GET** /v2/users/info | List user info|
|[**accountServiceListUsers**](#accountservicelistusers) | **GET** /v2/users | List users|
|[**accountServiceListUsers2**](#accountservicelistusers2) | **POST** /v2/users:list | List users|
|[**accountServiceResendInvitation**](#accountserviceresendinvitation) | **POST** /v2/users/{id}/resend-invitation | Resend invitation|
|[**accountServiceTriggerPasswordReset**](#accountservicetriggerpasswordreset) | **POST** /v2/users/{id}/password | Trigger password reset|
|[**accountServiceUpdateUser**](#accountserviceupdateuser) | **PUT** /v2/users/{id} | Update users|
|[**accountServiceUpdateUserRole**](#accountserviceupdateuserrole) | **PUT** /v2/users/{id}/role | Update user role|
|[**accountServiceUpdateUserStatus**](#accountserviceupdateuserstatus) | **PUT** /v2/users/{id}/status | Update user status|

# **accountServiceCreateUser**
> V2User accountServiceCreateUser(v2CreateUserRequest)

Create a new user

### Example

```typescript
import {
    UsersApi,
    Configuration,
    V2CreateUserRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let v2CreateUserRequest: V2CreateUserRequest; //

const { status, data } = await apiInstance.accountServiceCreateUser(
    v2CreateUserRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2CreateUserRequest** | **V2CreateUserRequest**|  | |


### Return type

**V2User**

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

# **accountServiceDeleteUser**
> object accountServiceDeleteUser()

Delete a user

### Example

```typescript
import {
    UsersApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let id: string; //The user ID (default to undefined)

const { status, data } = await apiInstance.accountServiceDeleteUser(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The user ID | defaults to undefined|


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

# **accountServiceDeleteUserAuthMethods**
> object accountServiceDeleteUserAuthMethods()

Delete all authentication methods for a user

### Example

```typescript
import {
    UsersApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let id: string; //The user ID (default to undefined)

const { status, data } = await apiInstance.accountServiceDeleteUserAuthMethods(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The user ID | defaults to undefined|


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

# **accountServiceGetUser**
> V2User accountServiceGetUser()

Get a user

### Example

```typescript
import {
    UsersApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let id: string; //The user ID (default to undefined)

const { status, data } = await apiInstance.accountServiceGetUser(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The user ID | defaults to undefined|


### Return type

**V2User**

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

# **accountServiceGetUserInfo**
> V2UserInfo accountServiceGetUserInfo()

Get a users info

### Example

```typescript
import {
    UsersApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let id: string; //The user ID (default to undefined)

const { status, data } = await apiInstance.accountServiceGetUserInfo(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The user ID | defaults to undefined|


### Return type

**V2UserInfo**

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

# **accountServiceListUserAuthMethods**
> Array<V2UserAuthMethod> accountServiceListUserAuthMethods()

List a users authentication methods

### Example

```typescript
import {
    UsersApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let id: string; //The user ID (default to undefined)

const { status, data } = await apiInstance.accountServiceListUserAuthMethods(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The user ID | defaults to undefined|


### Return type

**Array<V2UserAuthMethod>**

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

# **accountServiceListUserInfo**
> V2ListUserInfoResponse accountServiceListUserInfo()

List user info

### Example

```typescript
import {
    UsersApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

const { status, data } = await apiInstance.accountServiceListUserInfo();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**V2ListUserInfoResponse**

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

# **accountServiceListUsers**
> V2ListUsersResponse accountServiceListUsers()

List users

### Example

```typescript
import {
    UsersApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let role: 'ADMINISTRATOR' | 'APPROVER' | 'AUDITOR' | 'OWNER' | 'PROPOSER' | 'VIEWER'; //The role to filter by (optional) (default to undefined)
let filterIdEq: string; //Exact match (optional) (default to undefined)
let filterIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterEmailEq: string; //Exact match (optional) (default to undefined)
let filterEmailNotEq: string; //Not equal to (optional) (default to undefined)
let filterEmailContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterEmailStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterEmailEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterEmailIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterEmailNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterEmailIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterFirstNameEq: string; //Exact match (optional) (default to undefined)
let filterFirstNameNotEq: string; //Not equal to (optional) (default to undefined)
let filterFirstNameContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterFirstNameStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterFirstNameEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterFirstNameIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterFirstNameNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterFirstNameIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterLastNameEq: string; //Exact match (optional) (default to undefined)
let filterLastNameNotEq: string; //Not equal to (optional) (default to undefined)
let filterLastNameContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterLastNameStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterLastNameEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterLastNameIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterLastNameNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterLastNameIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterRole: 'ADMINISTRATOR' | 'APPROVER' | 'AUDITOR' | 'OWNER' | 'PROPOSER' | 'VIEWER'; //Filter by role (optional) (default to undefined)
let filterStatus: 'CREATED' | 'INVITED' | 'ACTIVATED' | 'BLOCKED' | 'REJECTED' | 'DELETED' | 'ERROR' | 'CREATION_APPROVAL_PENDING' | 'CREATION_APPROVAL_COMPLETE' | 'BLOCK_APPROVAL_PENDING' | 'BLOCK_APPROVAL_COMPLETE' | 'UNBLOCK_APPROVAL_PENDING' | 'UNBLOCK_APPROVAL_COMPLETE' | 'MODIFICATION_APPROVAL_PENDING' | 'MODIFICATION_APPROVAL_COMPLETE'; //Filter by user status (optional) (default to undefined)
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
let paginationPageSize: number; //Number of results per page (default 50, max 1000) (optional) (default to undefined)
let paginationPageToken: string; //Token for pagination from previous response (optional) (default to undefined)
let paginationOrderBy: string; //Field to order results by (optional) (default to undefined)
let paginationOrder: 'SORT_ORDER_ASC' | 'SORT_ORDER_DESC'; //Sort order (ASC or DESC) (optional) (default to undefined)
let search: string; //Case-insensitive search over user name and email. (optional) (default to undefined)

const { status, data } = await apiInstance.accountServiceListUsers(
    role,
    filterIdEq,
    filterIdNotEq,
    filterIdContains,
    filterIdStartsWith,
    filterIdEndsWith,
    filterIdIn,
    filterIdNotIn,
    filterIdIsNull,
    filterEmailEq,
    filterEmailNotEq,
    filterEmailContains,
    filterEmailStartsWith,
    filterEmailEndsWith,
    filterEmailIn,
    filterEmailNotIn,
    filterEmailIsNull,
    filterFirstNameEq,
    filterFirstNameNotEq,
    filterFirstNameContains,
    filterFirstNameStartsWith,
    filterFirstNameEndsWith,
    filterFirstNameIn,
    filterFirstNameNotIn,
    filterFirstNameIsNull,
    filterLastNameEq,
    filterLastNameNotEq,
    filterLastNameContains,
    filterLastNameStartsWith,
    filterLastNameEndsWith,
    filterLastNameIn,
    filterLastNameNotIn,
    filterLastNameIsNull,
    filterRole,
    filterStatus,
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
    paginationPageSize,
    paginationPageToken,
    paginationOrderBy,
    paginationOrder,
    search
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **role** | [**&#39;ADMINISTRATOR&#39; | &#39;APPROVER&#39; | &#39;AUDITOR&#39; | &#39;OWNER&#39; | &#39;PROPOSER&#39; | &#39;VIEWER&#39;**]**Array<&#39;ADMINISTRATOR&#39; &#124; &#39;APPROVER&#39; &#124; &#39;AUDITOR&#39; &#124; &#39;OWNER&#39; &#124; &#39;PROPOSER&#39; &#124; &#39;VIEWER&#39;>** | The role to filter by | (optional) defaults to undefined|
| **filterIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterEmailEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterEmailNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterEmailContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterEmailStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterEmailEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterEmailIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterEmailNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterEmailIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterFirstNameEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterFirstNameNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterFirstNameContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterFirstNameStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterFirstNameEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterFirstNameIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterFirstNameNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterFirstNameIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterLastNameEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterLastNameNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterLastNameContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterLastNameStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterLastNameEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterLastNameIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterLastNameNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterLastNameIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterRole** | [**&#39;ADMINISTRATOR&#39; | &#39;APPROVER&#39; | &#39;AUDITOR&#39; | &#39;OWNER&#39; | &#39;PROPOSER&#39; | &#39;VIEWER&#39;**]**Array<&#39;ADMINISTRATOR&#39; &#124; &#39;APPROVER&#39; &#124; &#39;AUDITOR&#39; &#124; &#39;OWNER&#39; &#124; &#39;PROPOSER&#39; &#124; &#39;VIEWER&#39;>** | Filter by role | (optional) defaults to undefined|
| **filterStatus** | [**&#39;CREATED&#39; | &#39;INVITED&#39; | &#39;ACTIVATED&#39; | &#39;BLOCKED&#39; | &#39;REJECTED&#39; | &#39;DELETED&#39; | &#39;ERROR&#39; | &#39;CREATION_APPROVAL_PENDING&#39; | &#39;CREATION_APPROVAL_COMPLETE&#39; | &#39;BLOCK_APPROVAL_PENDING&#39; | &#39;BLOCK_APPROVAL_COMPLETE&#39; | &#39;UNBLOCK_APPROVAL_PENDING&#39; | &#39;UNBLOCK_APPROVAL_COMPLETE&#39; | &#39;MODIFICATION_APPROVAL_PENDING&#39; | &#39;MODIFICATION_APPROVAL_COMPLETE&#39;**]**Array<&#39;CREATED&#39; &#124; &#39;INVITED&#39; &#124; &#39;ACTIVATED&#39; &#124; &#39;BLOCKED&#39; &#124; &#39;REJECTED&#39; &#124; &#39;DELETED&#39; &#124; &#39;ERROR&#39; &#124; &#39;CREATION_APPROVAL_PENDING&#39; &#124; &#39;CREATION_APPROVAL_COMPLETE&#39; &#124; &#39;BLOCK_APPROVAL_PENDING&#39; &#124; &#39;BLOCK_APPROVAL_COMPLETE&#39; &#124; &#39;UNBLOCK_APPROVAL_PENDING&#39; &#124; &#39;UNBLOCK_APPROVAL_COMPLETE&#39; &#124; &#39;MODIFICATION_APPROVAL_PENDING&#39; &#124; &#39;MODIFICATION_APPROVAL_COMPLETE&#39;>** | Filter by user status | (optional) defaults to undefined|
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
| **paginationPageSize** | [**number**] | Number of results per page (default 50, max 1000) | (optional) defaults to undefined|
| **paginationPageToken** | [**string**] | Token for pagination from previous response | (optional) defaults to undefined|
| **paginationOrderBy** | [**string**] | Field to order results by | (optional) defaults to undefined|
| **paginationOrder** | [**&#39;SORT_ORDER_ASC&#39; | &#39;SORT_ORDER_DESC&#39;**]**Array<&#39;SORT_ORDER_ASC&#39; &#124; &#39;SORT_ORDER_DESC&#39;>** | Sort order (ASC or DESC) | (optional) defaults to undefined|
| **search** | [**string**] | Case-insensitive search over user name and email. | (optional) defaults to undefined|


### Return type

**V2ListUsersResponse**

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

# **accountServiceListUsers2**
> V2ListUsersResponse accountServiceListUsers2(v2ListUsersRequest)

List users

### Example

```typescript
import {
    UsersApi,
    Configuration,
    V2ListUsersRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let v2ListUsersRequest: V2ListUsersRequest; //

const { status, data } = await apiInstance.accountServiceListUsers2(
    v2ListUsersRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2ListUsersRequest** | **V2ListUsersRequest**|  | |


### Return type

**V2ListUsersResponse**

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

# **accountServiceResendInvitation**
> V2User accountServiceResendInvitation()

Resend an invitation to a user who is in the invited state

### Example

```typescript
import {
    UsersApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let id: string; //The user ID (default to undefined)

const { status, data } = await apiInstance.accountServiceResendInvitation(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The user ID | defaults to undefined|


### Return type

**V2User**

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

# **accountServiceTriggerPasswordReset**
> object accountServiceTriggerPasswordReset()

Triggers a password reset and sends an email to the user

### Example

```typescript
import {
    UsersApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let id: string; //The user ID (default to undefined)

const { status, data } = await apiInstance.accountServiceTriggerPasswordReset(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The user ID | defaults to undefined|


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

# **accountServiceUpdateUser**
> V2User accountServiceUpdateUser(accountServiceUpdateUserRequest)

Update a user

### Example

```typescript
import {
    UsersApi,
    Configuration,
    AccountServiceUpdateUserRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let id: string; //The user ID (default to undefined)
let accountServiceUpdateUserRequest: AccountServiceUpdateUserRequest; //

const { status, data } = await apiInstance.accountServiceUpdateUser(
    id,
    accountServiceUpdateUserRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **accountServiceUpdateUserRequest** | **AccountServiceUpdateUserRequest**|  | |
| **id** | [**string**] | The user ID | defaults to undefined|


### Return type

**V2User**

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

# **accountServiceUpdateUserRole**
> V2User accountServiceUpdateUserRole(accountServiceUpdateUserRoleRequest)

Update a users role

### Example

```typescript
import {
    UsersApi,
    Configuration,
    AccountServiceUpdateUserRoleRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let id: string; //The user ID (default to undefined)
let accountServiceUpdateUserRoleRequest: AccountServiceUpdateUserRoleRequest; //

const { status, data } = await apiInstance.accountServiceUpdateUserRole(
    id,
    accountServiceUpdateUserRoleRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **accountServiceUpdateUserRoleRequest** | **AccountServiceUpdateUserRoleRequest**|  | |
| **id** | [**string**] | The user ID | defaults to undefined|


### Return type

**V2User**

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

# **accountServiceUpdateUserStatus**
> V2User accountServiceUpdateUserStatus(accountServiceUpdateUserStatusRequest)

Update a users status

### Example

```typescript
import {
    UsersApi,
    Configuration,
    AccountServiceUpdateUserStatusRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let id: string; //The user ID (default to undefined)
let accountServiceUpdateUserStatusRequest: AccountServiceUpdateUserStatusRequest; //

const { status, data } = await apiInstance.accountServiceUpdateUserStatus(
    id,
    accountServiceUpdateUserStatusRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **accountServiceUpdateUserStatusRequest** | **AccountServiceUpdateUserStatusRequest**|  | |
| **id** | [**string**] | The user ID | defaults to undefined|


### Return type

**V2User**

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

