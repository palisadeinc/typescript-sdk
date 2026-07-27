# WalletConnectApi

All URIs are relative to *https://api.sandbox.palisade.co*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**walletConnectServiceAcceptConnection**](#walletconnectserviceacceptconnection) | **PUT** /v2/vaults/{vaultId}/wallets/{walletId}/connections/{id}/accept | Accept a wallet connect connection|
|[**walletConnectServiceCreateConnection**](#walletconnectservicecreateconnection) | **POST** /v2/vaults/{vaultId}/wallets/{walletId}/connections | Propose a new wallet connect connection|
|[**walletConnectServiceDisconnectConnection**](#walletconnectservicedisconnectconnection) | **PUT** /v2/vaults/{vaultId}/wallets/{walletId}/connections/{id}/disconnect | Disconnects a wallet connect connection|
|[**walletConnectServiceGetConnection**](#walletconnectservicegetconnection) | **GET** /v2/vaults/{vaultId}/wallets/{walletId}/connections/{id} | Get a wallet connect connection|
|[**walletConnectServiceListConnections**](#walletconnectservicelistconnections) | **GET** /v2/vaults/{vaultId}/wallets/{walletId}/connections | List connections for the wallet|
|[**walletConnectServiceListConnections2**](#walletconnectservicelistconnections2) | **POST** /v2/vaults/{vaultId}/wallets/{walletId}/connections:list | List connections for the wallet|
|[**walletConnectServiceListGlobalConnections**](#walletconnectservicelistglobalconnections) | **GET** /v2/connections | List connections for the organization|
|[**walletConnectServiceListGlobalConnections2**](#walletconnectservicelistglobalconnections2) | **POST** /v2/connections:list | List connections for the organization|
|[**walletConnectServiceRejectConnection**](#walletconnectservicerejectconnection) | **PUT** /v2/vaults/{vaultId}/wallets/{walletId}/connections/{id}/reject | Reject a wallet connect connection|

# **walletConnectServiceAcceptConnection**
> V2Connection walletConnectServiceAcceptConnection()

Accept a wallet connect connection by ID

### Example

```typescript
import {
    WalletConnectApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WalletConnectApi(configuration);

let vaultId: string; //The vault ID that the connection is associated with (default to undefined)
let walletId: string; //The wallet ID that the connection is associated with (default to undefined)
let id: string; //The connection ID (default to undefined)

const { status, data } = await apiInstance.walletConnectServiceAcceptConnection(
    vaultId,
    walletId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **vaultId** | [**string**] | The vault ID that the connection is associated with | defaults to undefined|
| **walletId** | [**string**] | The wallet ID that the connection is associated with | defaults to undefined|
| **id** | [**string**] | The connection ID | defaults to undefined|


### Return type

**V2Connection**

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

# **walletConnectServiceCreateConnection**
> V2Connection walletConnectServiceCreateConnection(walletConnectServiceCreateConnectionRequest)

Proposes a new wallet connect connection using the provided URI

### Example

```typescript
import {
    WalletConnectApi,
    Configuration,
    WalletConnectServiceCreateConnectionRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WalletConnectApi(configuration);

let vaultId: string; //The vault ID that the connection is associated with (default to undefined)
let walletId: string; //The wallet ID that the connection is associated with (default to undefined)
let walletConnectServiceCreateConnectionRequest: WalletConnectServiceCreateConnectionRequest; //

const { status, data } = await apiInstance.walletConnectServiceCreateConnection(
    vaultId,
    walletId,
    walletConnectServiceCreateConnectionRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **walletConnectServiceCreateConnectionRequest** | **WalletConnectServiceCreateConnectionRequest**|  | |
| **vaultId** | [**string**] | The vault ID that the connection is associated with | defaults to undefined|
| **walletId** | [**string**] | The wallet ID that the connection is associated with | defaults to undefined|


### Return type

**V2Connection**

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

# **walletConnectServiceDisconnectConnection**
> V2Connection walletConnectServiceDisconnectConnection()

Disconnects a wallet connect connection by ID

### Example

```typescript
import {
    WalletConnectApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WalletConnectApi(configuration);

let vaultId: string; //The vault ID that the connection is associated with (default to undefined)
let walletId: string; //The wallet ID that the connection is associated with (default to undefined)
let id: string; //The connection ID (default to undefined)

const { status, data } = await apiInstance.walletConnectServiceDisconnectConnection(
    vaultId,
    walletId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **vaultId** | [**string**] | The vault ID that the connection is associated with | defaults to undefined|
| **walletId** | [**string**] | The wallet ID that the connection is associated with | defaults to undefined|
| **id** | [**string**] | The connection ID | defaults to undefined|


### Return type

**V2Connection**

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

# **walletConnectServiceGetConnection**
> V2Connection walletConnectServiceGetConnection()

Get a wallet connect connection by ID

### Example

```typescript
import {
    WalletConnectApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WalletConnectApi(configuration);

let vaultId: string; //The vault ID that the connection is associated with (default to undefined)
let walletId: string; //The wallet ID that the connection is associated with (default to undefined)
let id: string; //The connection ID (default to undefined)

const { status, data } = await apiInstance.walletConnectServiceGetConnection(
    vaultId,
    walletId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **vaultId** | [**string**] | The vault ID that the connection is associated with | defaults to undefined|
| **walletId** | [**string**] | The wallet ID that the connection is associated with | defaults to undefined|
| **id** | [**string**] | The connection ID | defaults to undefined|


### Return type

**V2Connection**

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

# **walletConnectServiceListConnections**
> V2ListConnectionsResponse walletConnectServiceListConnections()

List all wallet connect connections for the wallet

### Example

```typescript
import {
    WalletConnectApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WalletConnectApi(configuration);

let vaultId: string; //The vault ID that the connection is associated with (default to undefined)
let walletId: string; //The wallet ID that the connection is associated with (default to undefined)
let status: 'CREATED' | 'PROPOSING' | 'PROPOSED' | 'CONNECTED' | 'DISCONNECTED' | 'REJECTED' | 'UNSUPPORTED' | 'EXPIRED' | 'ERROR'; //The connection status (optional) (default to undefined)
let paginationPageSize: number; //Number of results per page (default 50, max 1000) (optional) (default to undefined)
let paginationPageToken: string; //Token for pagination from previous response (optional) (default to undefined)
let paginationOrderBy: string; //Field to order results by (optional) (default to undefined)
let paginationOrder: 'SORT_ORDER_ASC' | 'SORT_ORDER_DESC'; //Sort order (ASC or DESC) (optional) (default to undefined)

const { status, data } = await apiInstance.walletConnectServiceListConnections(
    vaultId,
    walletId,
    status,
    paginationPageSize,
    paginationPageToken,
    paginationOrderBy,
    paginationOrder
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **vaultId** | [**string**] | The vault ID that the connection is associated with | defaults to undefined|
| **walletId** | [**string**] | The wallet ID that the connection is associated with | defaults to undefined|
| **status** | [**&#39;CREATED&#39; | &#39;PROPOSING&#39; | &#39;PROPOSED&#39; | &#39;CONNECTED&#39; | &#39;DISCONNECTED&#39; | &#39;REJECTED&#39; | &#39;UNSUPPORTED&#39; | &#39;EXPIRED&#39; | &#39;ERROR&#39;**]**Array<&#39;CREATED&#39; &#124; &#39;PROPOSING&#39; &#124; &#39;PROPOSED&#39; &#124; &#39;CONNECTED&#39; &#124; &#39;DISCONNECTED&#39; &#124; &#39;REJECTED&#39; &#124; &#39;UNSUPPORTED&#39; &#124; &#39;EXPIRED&#39; &#124; &#39;ERROR&#39;>** | The connection status | (optional) defaults to undefined|
| **paginationPageSize** | [**number**] | Number of results per page (default 50, max 1000) | (optional) defaults to undefined|
| **paginationPageToken** | [**string**] | Token for pagination from previous response | (optional) defaults to undefined|
| **paginationOrderBy** | [**string**] | Field to order results by | (optional) defaults to undefined|
| **paginationOrder** | [**&#39;SORT_ORDER_ASC&#39; | &#39;SORT_ORDER_DESC&#39;**]**Array<&#39;SORT_ORDER_ASC&#39; &#124; &#39;SORT_ORDER_DESC&#39;>** | Sort order (ASC or DESC) | (optional) defaults to undefined|


### Return type

**V2ListConnectionsResponse**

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

# **walletConnectServiceListConnections2**
> V2ListConnectionsResponse walletConnectServiceListConnections2(walletConnectServiceListConnections2Request)

List all wallet connect connections for the wallet

### Example

```typescript
import {
    WalletConnectApi,
    Configuration,
    WalletConnectServiceListConnections2Request
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WalletConnectApi(configuration);

let vaultId: string; //The vault ID that the connection is associated with (default to undefined)
let walletId: string; //The wallet ID that the connection is associated with (default to undefined)
let walletConnectServiceListConnections2Request: WalletConnectServiceListConnections2Request; //

const { status, data } = await apiInstance.walletConnectServiceListConnections2(
    vaultId,
    walletId,
    walletConnectServiceListConnections2Request
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **walletConnectServiceListConnections2Request** | **WalletConnectServiceListConnections2Request**|  | |
| **vaultId** | [**string**] | The vault ID that the connection is associated with | defaults to undefined|
| **walletId** | [**string**] | The wallet ID that the connection is associated with | defaults to undefined|


### Return type

**V2ListConnectionsResponse**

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

# **walletConnectServiceListGlobalConnections**
> V2ListGlobalConnectionsResponse walletConnectServiceListGlobalConnections()

List all wallet connect connections for the organization

### Example

```typescript
import {
    WalletConnectApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WalletConnectApi(configuration);

let status: 'CREATED' | 'PROPOSING' | 'PROPOSED' | 'CONNECTED' | 'DISCONNECTED' | 'REJECTED' | 'UNSUPPORTED' | 'EXPIRED' | 'ERROR'; //The connection status (optional) (default to undefined)
let paginationPageSize: number; //Number of results per page (default 50, max 1000) (optional) (default to undefined)
let paginationPageToken: string; //Token for pagination from previous response (optional) (default to undefined)
let paginationOrderBy: string; //Field to order results by (optional) (default to undefined)
let paginationOrder: 'SORT_ORDER_ASC' | 'SORT_ORDER_DESC'; //Sort order (ASC or DESC) (optional) (default to undefined)

const { status, data } = await apiInstance.walletConnectServiceListGlobalConnections(
    status,
    paginationPageSize,
    paginationPageToken,
    paginationOrderBy,
    paginationOrder
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **status** | [**&#39;CREATED&#39; | &#39;PROPOSING&#39; | &#39;PROPOSED&#39; | &#39;CONNECTED&#39; | &#39;DISCONNECTED&#39; | &#39;REJECTED&#39; | &#39;UNSUPPORTED&#39; | &#39;EXPIRED&#39; | &#39;ERROR&#39;**]**Array<&#39;CREATED&#39; &#124; &#39;PROPOSING&#39; &#124; &#39;PROPOSED&#39; &#124; &#39;CONNECTED&#39; &#124; &#39;DISCONNECTED&#39; &#124; &#39;REJECTED&#39; &#124; &#39;UNSUPPORTED&#39; &#124; &#39;EXPIRED&#39; &#124; &#39;ERROR&#39;>** | The connection status | (optional) defaults to undefined|
| **paginationPageSize** | [**number**] | Number of results per page (default 50, max 1000) | (optional) defaults to undefined|
| **paginationPageToken** | [**string**] | Token for pagination from previous response | (optional) defaults to undefined|
| **paginationOrderBy** | [**string**] | Field to order results by | (optional) defaults to undefined|
| **paginationOrder** | [**&#39;SORT_ORDER_ASC&#39; | &#39;SORT_ORDER_DESC&#39;**]**Array<&#39;SORT_ORDER_ASC&#39; &#124; &#39;SORT_ORDER_DESC&#39;>** | Sort order (ASC or DESC) | (optional) defaults to undefined|


### Return type

**V2ListGlobalConnectionsResponse**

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

# **walletConnectServiceListGlobalConnections2**
> V2ListGlobalConnectionsResponse walletConnectServiceListGlobalConnections2(v2ListGlobalConnectionsRequest)

List all wallet connect connections for the organization

### Example

```typescript
import {
    WalletConnectApi,
    Configuration,
    V2ListGlobalConnectionsRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WalletConnectApi(configuration);

let v2ListGlobalConnectionsRequest: V2ListGlobalConnectionsRequest; //

const { status, data } = await apiInstance.walletConnectServiceListGlobalConnections2(
    v2ListGlobalConnectionsRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2ListGlobalConnectionsRequest** | **V2ListGlobalConnectionsRequest**|  | |


### Return type

**V2ListGlobalConnectionsResponse**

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

# **walletConnectServiceRejectConnection**
> V2Connection walletConnectServiceRejectConnection()

Reject a wallet connect connection by ID

### Example

```typescript
import {
    WalletConnectApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WalletConnectApi(configuration);

let vaultId: string; //The vault ID that the connection is associated with (default to undefined)
let walletId: string; //The wallet ID that the connection is associated with (default to undefined)
let id: string; //The connection ID (default to undefined)

const { status, data } = await apiInstance.walletConnectServiceRejectConnection(
    vaultId,
    walletId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **vaultId** | [**string**] | The vault ID that the connection is associated with | defaults to undefined|
| **walletId** | [**string**] | The wallet ID that the connection is associated with | defaults to undefined|
| **id** | [**string**] | The connection ID | defaults to undefined|


### Return type

**V2Connection**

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

