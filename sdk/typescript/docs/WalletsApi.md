# WalletsApi

All URIs are relative to *https://api.sandbox.palisade.co*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**vaultServiceCreateWallet**](#vaultservicecreatewallet) | **POST** /v2/vaults/{vaultId}/wallets | Create a wallet|
|[**vaultServiceDeleteWallet**](#vaultservicedeletewallet) | **DELETE** /v2/vaults/{vaultId}/wallets/{walletId} | Delete a wallet|
|[**vaultServiceGetWallet**](#vaultservicegetwallet) | **GET** /v2/vaults/{vaultId}/wallets/{walletId} | Get a wallet|
|[**vaultServiceGetWalletByID**](#vaultservicegetwalletbyid) | **GET** /v2/wallets/{id} | Get a wallet by ID|
|[**vaultServiceGetWalletSequence**](#vaultservicegetwalletsequence) | **GET** /v2/vaults/{vaultId}/wallets/{walletId}/sequence | Get a wallet nonce/sequence|
|[**vaultServiceListGlobalWallets**](#vaultservicelistglobalwallets) | **GET** /v2/wallets | List organization wallets|
|[**vaultServiceListGlobalWallets2**](#vaultservicelistglobalwallets2) | **POST** /v2/wallets:list | List organization wallets|
|[**vaultServiceListVaultWallets**](#vaultservicelistvaultwallets) | **GET** /v2/vaults/{vaultId}/wallets | List vault wallets|
|[**vaultServiceListVaultWallets2**](#vaultservicelistvaultwallets2) | **POST** /v2/vaults/{vaultId}/wallets:list | List vault wallets|
|[**vaultServiceUpdateWallet**](#vaultserviceupdatewallet) | **PUT** /v2/vaults/{vaultId}/wallets/{walletId} | Update a wallet|
|[**vaultServiceUpdateWalletSettings**](#vaultserviceupdatewalletsettings) | **PUT** /v2/vaults/{vaultId}/wallets/{walletId}/settings | Update a wallet\&#39;s settings|

# **vaultServiceCreateWallet**
> Vaultv2Wallet vaultServiceCreateWallet(vaultServiceCreateWalletRequest)

Create a new HSM or MPC wallet within a vault

### Example

```typescript
import {
    WalletsApi,
    Configuration,
    VaultServiceCreateWalletRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WalletsApi(configuration);

let vaultId: string; //The vault ID (default to undefined)
let vaultServiceCreateWalletRequest: VaultServiceCreateWalletRequest; //

const { status, data } = await apiInstance.vaultServiceCreateWallet(
    vaultId,
    vaultServiceCreateWalletRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **vaultServiceCreateWalletRequest** | **VaultServiceCreateWalletRequest**|  | |
| **vaultId** | [**string**] | The vault ID | defaults to undefined|


### Return type

**Vaultv2Wallet**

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

# **vaultServiceDeleteWallet**
> object vaultServiceDeleteWallet()

Delete a wallet by ID (A wallet can only be deleted if it is in PROVISIONING_FAILED status)

### Example

```typescript
import {
    WalletsApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WalletsApi(configuration);

let vaultId: string; //The vault ID (default to undefined)
let walletId: string; //The wallet ID (default to undefined)

const { status, data } = await apiInstance.vaultServiceDeleteWallet(
    vaultId,
    walletId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **vaultId** | [**string**] | The vault ID | defaults to undefined|
| **walletId** | [**string**] | The wallet ID | defaults to undefined|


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

# **vaultServiceGetWallet**
> Vaultv2Wallet vaultServiceGetWallet()

Get a wallet by ID

### Example

```typescript
import {
    WalletsApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WalletsApi(configuration);

let vaultId: string; //The vault ID (default to undefined)
let walletId: string; //The wallet ID (default to undefined)

const { status, data } = await apiInstance.vaultServiceGetWallet(
    vaultId,
    walletId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **vaultId** | [**string**] | The vault ID | defaults to undefined|
| **walletId** | [**string**] | The wallet ID | defaults to undefined|


### Return type

**Vaultv2Wallet**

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

# **vaultServiceGetWalletByID**
> Vaultv2Wallet vaultServiceGetWalletByID()

Get a wallet by its unique ID

### Example

```typescript
import {
    WalletsApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WalletsApi(configuration);

let id: string; //The wallet ID (default to undefined)

const { status, data } = await apiInstance.vaultServiceGetWalletByID(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | The wallet ID | defaults to undefined|


### Return type

**Vaultv2Wallet**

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

# **vaultServiceGetWalletSequence**
> V2GetWalletSequenceResponse vaultServiceGetWalletSequence()

Get blockchain nonce/sequence of a specific wallet by ID

### Example

```typescript
import {
    WalletsApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WalletsApi(configuration);

let vaultId: string; //The vault ID (default to undefined)
let walletId: string; //The wallet ID (default to undefined)

const { status, data } = await apiInstance.vaultServiceGetWalletSequence(
    vaultId,
    walletId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **vaultId** | [**string**] | The vault ID | defaults to undefined|
| **walletId** | [**string**] | The wallet ID | defaults to undefined|


### Return type

**V2GetWalletSequenceResponse**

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

# **vaultServiceListGlobalWallets**
> V2ListGlobalWalletsResponse vaultServiceListGlobalWallets()

List all wallets within the organization

### Example

```typescript
import {
    WalletsApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WalletsApi(configuration);

let pageSize: number; //The number of results to return per page (default 50, max 1000) (optional) (default to undefined)
let pageToken: string; //The token to retrieve the next page of results (optional) (default to undefined)
let blockchain: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //The blockchain of the wallet (optional) (default to undefined)
let correlationId: string; //Correlation ID for tracking various actions on the wallet (optional) (default to undefined)
let address: string; //The wallet address to filter by (optional) (default to undefined)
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
let filterVaultIdEq: string; //Exact match (optional) (default to undefined)
let filterVaultIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterVaultIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterVaultIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterVaultIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterVaultIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterVaultIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterVaultIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterNameEq: string; //Exact match (optional) (default to undefined)
let filterNameNotEq: string; //Not equal to (optional) (default to undefined)
let filterNameContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterNameStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterNameEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterNameIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterNameNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterNameIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterAddressEq: string; //Exact match (optional) (default to undefined)
let filterAddressNotEq: string; //Not equal to (optional) (default to undefined)
let filterAddressContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterAddressStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterAddressEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterAddressIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterAddressNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterAddressIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterAliasEq: string; //Exact match (optional) (default to undefined)
let filterAliasNotEq: string; //Not equal to (optional) (default to undefined)
let filterAliasContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterAliasStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterAliasEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterAliasIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterAliasNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterAliasIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterExternalIdEq: string; //Exact match (optional) (default to undefined)
let filterExternalIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterExternalIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterExternalIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterExternalIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterExternalIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterExternalIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterExternalIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterCorrelationIdEq: string; //Exact match (optional) (default to undefined)
let filterCorrelationIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterCorrelationIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterCorrelationIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterCorrelationIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterCorrelationIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterCorrelationIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterCorrelationIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterBlockchainEq: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //Exact blockchain match (optional) (default to undefined)
let filterBlockchainNotEq: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //Exclude this blockchain (optional) (default to undefined)
let filterBlockchainIn: Array<'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'>; //Blockchain is in this list (optional) (default to undefined)
let filterBlockchainNotIn: Array<'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'>; //Blockchain is not in this list (optional) (default to undefined)
let filterStatus: 'CREATED' | 'PROVISIONING' | 'PROVISIONED_WALLET' | 'PROVISIONING_POLICY' | 'PROVISIONING_COMPLIANCE' | 'PROVISIONED_COMPLIANCE' | 'PROVISIONED' | 'PROVISIONING_FAILED'; //Filter by wallet status (optional) (default to undefined)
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
let search: string; //Case-insensitive search over wallet ID, name, address, alias, external ID, and correlation ID. (optional) (default to undefined)

const { status, data } = await apiInstance.vaultServiceListGlobalWallets(
    pageSize,
    pageToken,
    blockchain,
    correlationId,
    address,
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
    filterVaultIdEq,
    filterVaultIdNotEq,
    filterVaultIdContains,
    filterVaultIdStartsWith,
    filterVaultIdEndsWith,
    filterVaultIdIn,
    filterVaultIdNotIn,
    filterVaultIdIsNull,
    filterNameEq,
    filterNameNotEq,
    filterNameContains,
    filterNameStartsWith,
    filterNameEndsWith,
    filterNameIn,
    filterNameNotIn,
    filterNameIsNull,
    filterAddressEq,
    filterAddressNotEq,
    filterAddressContains,
    filterAddressStartsWith,
    filterAddressEndsWith,
    filterAddressIn,
    filterAddressNotIn,
    filterAddressIsNull,
    filterAliasEq,
    filterAliasNotEq,
    filterAliasContains,
    filterAliasStartsWith,
    filterAliasEndsWith,
    filterAliasIn,
    filterAliasNotIn,
    filterAliasIsNull,
    filterExternalIdEq,
    filterExternalIdNotEq,
    filterExternalIdContains,
    filterExternalIdStartsWith,
    filterExternalIdEndsWith,
    filterExternalIdIn,
    filterExternalIdNotIn,
    filterExternalIdIsNull,
    filterCorrelationIdEq,
    filterCorrelationIdNotEq,
    filterCorrelationIdContains,
    filterCorrelationIdStartsWith,
    filterCorrelationIdEndsWith,
    filterCorrelationIdIn,
    filterCorrelationIdNotIn,
    filterCorrelationIdIsNull,
    filterBlockchainEq,
    filterBlockchainNotEq,
    filterBlockchainIn,
    filterBlockchainNotIn,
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
    search
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **pageSize** | [**number**] | The number of results to return per page (default 50, max 1000) | (optional) defaults to undefined|
| **pageToken** | [**string**] | The token to retrieve the next page of results | (optional) defaults to undefined|
| **blockchain** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | The blockchain of the wallet | (optional) defaults to undefined|
| **correlationId** | [**string**] | Correlation ID for tracking various actions on the wallet | (optional) defaults to undefined|
| **address** | [**string**] | The wallet address to filter by | (optional) defaults to undefined|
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
| **filterVaultIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterVaultIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterVaultIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterVaultIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterVaultIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterVaultIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterVaultIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterVaultIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterNameEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterNameNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterNameContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterNameStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterNameEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterNameIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterNameNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterNameIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterAddressEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterAddressNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterAddressContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterAddressStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterAddressEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterAddressIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterAddressNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterAddressIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterAliasEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterAliasNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterAliasContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterAliasStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterAliasEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterAliasIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterAliasNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterAliasIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterExternalIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterExternalIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterExternalIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterExternalIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterExternalIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterExternalIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterExternalIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterExternalIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterCorrelationIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterCorrelationIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterCorrelationIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterCorrelationIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterCorrelationIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterCorrelationIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterCorrelationIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterCorrelationIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterBlockchainEq** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Exact blockchain match | (optional) defaults to undefined|
| **filterBlockchainNotEq** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Exclude this blockchain | (optional) defaults to undefined|
| **filterBlockchainIn** | **Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Blockchain is in this list | (optional) defaults to undefined|
| **filterBlockchainNotIn** | **Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Blockchain is not in this list | (optional) defaults to undefined|
| **filterStatus** | [**&#39;CREATED&#39; | &#39;PROVISIONING&#39; | &#39;PROVISIONED_WALLET&#39; | &#39;PROVISIONING_POLICY&#39; | &#39;PROVISIONING_COMPLIANCE&#39; | &#39;PROVISIONED_COMPLIANCE&#39; | &#39;PROVISIONED&#39; | &#39;PROVISIONING_FAILED&#39;**]**Array<&#39;CREATED&#39; &#124; &#39;PROVISIONING&#39; &#124; &#39;PROVISIONED_WALLET&#39; &#124; &#39;PROVISIONING_POLICY&#39; &#124; &#39;PROVISIONING_COMPLIANCE&#39; &#124; &#39;PROVISIONED_COMPLIANCE&#39; &#124; &#39;PROVISIONED&#39; &#124; &#39;PROVISIONING_FAILED&#39;>** | Filter by wallet status | (optional) defaults to undefined|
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
| **search** | [**string**] | Case-insensitive search over wallet ID, name, address, alias, external ID, and correlation ID. | (optional) defaults to undefined|


### Return type

**V2ListGlobalWalletsResponse**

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

# **vaultServiceListGlobalWallets2**
> V2ListGlobalWalletsResponse vaultServiceListGlobalWallets2(v2ListGlobalWalletsRequest)

List all wallets within the organization

### Example

```typescript
import {
    WalletsApi,
    Configuration,
    V2ListGlobalWalletsRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WalletsApi(configuration);

let v2ListGlobalWalletsRequest: V2ListGlobalWalletsRequest; //

const { status, data } = await apiInstance.vaultServiceListGlobalWallets2(
    v2ListGlobalWalletsRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2ListGlobalWalletsRequest** | **V2ListGlobalWalletsRequest**|  | |


### Return type

**V2ListGlobalWalletsResponse**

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

# **vaultServiceListVaultWallets**
> V2ListVaultWalletsResponse vaultServiceListVaultWallets()

List all wallets within a vault

### Example

```typescript
import {
    WalletsApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WalletsApi(configuration);

let vaultId: string; //The vault ID (default to undefined)
let pageSize: number; //The number of results to return per page (default 50, max 1000) (optional) (default to undefined)
let pageToken: string; //The token to retrieve the next page of results (optional) (default to undefined)
let blockchain: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //The blockchain of the wallet (optional) (default to undefined)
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
let filterVaultIdEq: string; //Exact match (optional) (default to undefined)
let filterVaultIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterVaultIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterVaultIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterVaultIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterVaultIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterVaultIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterVaultIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterNameEq: string; //Exact match (optional) (default to undefined)
let filterNameNotEq: string; //Not equal to (optional) (default to undefined)
let filterNameContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterNameStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterNameEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterNameIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterNameNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterNameIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterAddressEq: string; //Exact match (optional) (default to undefined)
let filterAddressNotEq: string; //Not equal to (optional) (default to undefined)
let filterAddressContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterAddressStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterAddressEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterAddressIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterAddressNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterAddressIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterAliasEq: string; //Exact match (optional) (default to undefined)
let filterAliasNotEq: string; //Not equal to (optional) (default to undefined)
let filterAliasContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterAliasStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterAliasEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterAliasIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterAliasNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterAliasIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterExternalIdEq: string; //Exact match (optional) (default to undefined)
let filterExternalIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterExternalIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterExternalIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterExternalIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterExternalIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterExternalIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterExternalIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterCorrelationIdEq: string; //Exact match (optional) (default to undefined)
let filterCorrelationIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterCorrelationIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterCorrelationIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterCorrelationIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterCorrelationIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterCorrelationIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterCorrelationIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterBlockchainEq: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //Exact blockchain match (optional) (default to undefined)
let filterBlockchainNotEq: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //Exclude this blockchain (optional) (default to undefined)
let filterBlockchainIn: Array<'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'>; //Blockchain is in this list (optional) (default to undefined)
let filterBlockchainNotIn: Array<'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'>; //Blockchain is not in this list (optional) (default to undefined)
let filterStatus: 'CREATED' | 'PROVISIONING' | 'PROVISIONED_WALLET' | 'PROVISIONING_POLICY' | 'PROVISIONING_COMPLIANCE' | 'PROVISIONED_COMPLIANCE' | 'PROVISIONED' | 'PROVISIONING_FAILED'; //Filter by wallet status (optional) (default to undefined)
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
let search: string; //Case-insensitive search over wallet ID, name, address, alias, external ID, and correlation ID. (optional) (default to undefined)

const { status, data } = await apiInstance.vaultServiceListVaultWallets(
    vaultId,
    pageSize,
    pageToken,
    blockchain,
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
    filterVaultIdEq,
    filterVaultIdNotEq,
    filterVaultIdContains,
    filterVaultIdStartsWith,
    filterVaultIdEndsWith,
    filterVaultIdIn,
    filterVaultIdNotIn,
    filterVaultIdIsNull,
    filterNameEq,
    filterNameNotEq,
    filterNameContains,
    filterNameStartsWith,
    filterNameEndsWith,
    filterNameIn,
    filterNameNotIn,
    filterNameIsNull,
    filterAddressEq,
    filterAddressNotEq,
    filterAddressContains,
    filterAddressStartsWith,
    filterAddressEndsWith,
    filterAddressIn,
    filterAddressNotIn,
    filterAddressIsNull,
    filterAliasEq,
    filterAliasNotEq,
    filterAliasContains,
    filterAliasStartsWith,
    filterAliasEndsWith,
    filterAliasIn,
    filterAliasNotIn,
    filterAliasIsNull,
    filterExternalIdEq,
    filterExternalIdNotEq,
    filterExternalIdContains,
    filterExternalIdStartsWith,
    filterExternalIdEndsWith,
    filterExternalIdIn,
    filterExternalIdNotIn,
    filterExternalIdIsNull,
    filterCorrelationIdEq,
    filterCorrelationIdNotEq,
    filterCorrelationIdContains,
    filterCorrelationIdStartsWith,
    filterCorrelationIdEndsWith,
    filterCorrelationIdIn,
    filterCorrelationIdNotIn,
    filterCorrelationIdIsNull,
    filterBlockchainEq,
    filterBlockchainNotEq,
    filterBlockchainIn,
    filterBlockchainNotIn,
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
    search
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **vaultId** | [**string**] | The vault ID | defaults to undefined|
| **pageSize** | [**number**] | The number of results to return per page (default 50, max 1000) | (optional) defaults to undefined|
| **pageToken** | [**string**] | The token to retrieve the next page of results | (optional) defaults to undefined|
| **blockchain** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | The blockchain of the wallet | (optional) defaults to undefined|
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
| **filterVaultIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterVaultIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterVaultIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterVaultIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterVaultIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterVaultIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterVaultIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterVaultIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterNameEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterNameNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterNameContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterNameStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterNameEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterNameIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterNameNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterNameIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterAddressEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterAddressNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterAddressContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterAddressStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterAddressEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterAddressIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterAddressNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterAddressIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterAliasEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterAliasNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterAliasContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterAliasStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterAliasEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterAliasIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterAliasNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterAliasIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterExternalIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterExternalIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterExternalIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterExternalIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterExternalIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterExternalIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterExternalIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterExternalIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterCorrelationIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterCorrelationIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterCorrelationIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterCorrelationIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterCorrelationIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterCorrelationIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterCorrelationIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterCorrelationIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterBlockchainEq** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Exact blockchain match | (optional) defaults to undefined|
| **filterBlockchainNotEq** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Exclude this blockchain | (optional) defaults to undefined|
| **filterBlockchainIn** | **Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Blockchain is in this list | (optional) defaults to undefined|
| **filterBlockchainNotIn** | **Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Blockchain is not in this list | (optional) defaults to undefined|
| **filterStatus** | [**&#39;CREATED&#39; | &#39;PROVISIONING&#39; | &#39;PROVISIONED_WALLET&#39; | &#39;PROVISIONING_POLICY&#39; | &#39;PROVISIONING_COMPLIANCE&#39; | &#39;PROVISIONED_COMPLIANCE&#39; | &#39;PROVISIONED&#39; | &#39;PROVISIONING_FAILED&#39;**]**Array<&#39;CREATED&#39; &#124; &#39;PROVISIONING&#39; &#124; &#39;PROVISIONED_WALLET&#39; &#124; &#39;PROVISIONING_POLICY&#39; &#124; &#39;PROVISIONING_COMPLIANCE&#39; &#124; &#39;PROVISIONED_COMPLIANCE&#39; &#124; &#39;PROVISIONED&#39; &#124; &#39;PROVISIONING_FAILED&#39;>** | Filter by wallet status | (optional) defaults to undefined|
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
| **search** | [**string**] | Case-insensitive search over wallet ID, name, address, alias, external ID, and correlation ID. | (optional) defaults to undefined|


### Return type

**V2ListVaultWalletsResponse**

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

# **vaultServiceListVaultWallets2**
> V2ListVaultWalletsResponse vaultServiceListVaultWallets2(vaultServiceListVaultWallets2Request)

List all wallets within a vault

### Example

```typescript
import {
    WalletsApi,
    Configuration,
    VaultServiceListVaultWallets2Request
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WalletsApi(configuration);

let vaultId: string; //The vault ID (default to undefined)
let vaultServiceListVaultWallets2Request: VaultServiceListVaultWallets2Request; //

const { status, data } = await apiInstance.vaultServiceListVaultWallets2(
    vaultId,
    vaultServiceListVaultWallets2Request
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **vaultServiceListVaultWallets2Request** | **VaultServiceListVaultWallets2Request**|  | |
| **vaultId** | [**string**] | The vault ID | defaults to undefined|


### Return type

**V2ListVaultWalletsResponse**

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

# **vaultServiceUpdateWallet**
> Vaultv2Wallet vaultServiceUpdateWallet(vaultServiceUpdateWalletRequest)

Update a wallet\'s name and description by ID

### Example

```typescript
import {
    WalletsApi,
    Configuration,
    VaultServiceUpdateWalletRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WalletsApi(configuration);

let vaultId: string; //The vault ID (default to undefined)
let walletId: string; //The wallet ID (default to undefined)
let vaultServiceUpdateWalletRequest: VaultServiceUpdateWalletRequest; //

const { status, data } = await apiInstance.vaultServiceUpdateWallet(
    vaultId,
    walletId,
    vaultServiceUpdateWalletRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **vaultServiceUpdateWalletRequest** | **VaultServiceUpdateWalletRequest**|  | |
| **vaultId** | [**string**] | The vault ID | defaults to undefined|
| **walletId** | [**string**] | The wallet ID | defaults to undefined|


### Return type

**Vaultv2Wallet**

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

# **vaultServiceUpdateWalletSettings**
> Vaultv2Wallet vaultServiceUpdateWalletSettings(vaultServiceUpdateWalletSettingsRequest)

Update a wallet\'s settings by ID

### Example

```typescript
import {
    WalletsApi,
    Configuration,
    VaultServiceUpdateWalletSettingsRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new WalletsApi(configuration);

let vaultId: string; //The vault ID (default to undefined)
let walletId: string; //The wallet ID (default to undefined)
let vaultServiceUpdateWalletSettingsRequest: VaultServiceUpdateWalletSettingsRequest; //

const { status, data } = await apiInstance.vaultServiceUpdateWalletSettings(
    vaultId,
    walletId,
    vaultServiceUpdateWalletSettingsRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **vaultServiceUpdateWalletSettingsRequest** | **VaultServiceUpdateWalletSettingsRequest**|  | |
| **vaultId** | [**string**] | The vault ID | defaults to undefined|
| **walletId** | [**string**] | The wallet ID | defaults to undefined|


### Return type

**Vaultv2Wallet**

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

