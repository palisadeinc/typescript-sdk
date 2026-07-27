# PoliciesApi

All URIs are relative to *https://api.sandbox.palisade.co*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**policyServiceCreateWalletLimit**](#policyservicecreatewalletlimit) | **PUT** /v2/vaults/{vaultId}/wallets/{walletId}/policy-rules/limits | Create a wallet limit policy|
|[**policyServiceDeleteWalletLimit**](#policyservicedeletewalletlimit) | **DELETE** /v2/vaults/{vaultId}/wallets/{walletId}/policy-rules/limits/{id} | Delete a wallet limit policy|
|[**policyServiceGetWalletLimit**](#policyservicegetwalletlimit) | **GET** /v2/vaults/{vaultId}/wallets/{walletId}/policy-rules/limits/{id} | Get a wallet limit policy|
|[**policyServiceListGlobalWalletLimits**](#policyservicelistglobalwalletlimits) | **GET** /v2/policy-rules/limits | List organization wallet limits|
|[**policyServiceListGlobalWalletLimits2**](#policyservicelistglobalwalletlimits2) | **POST** /v2/policy-rules/limits:list | List organization wallet limits|
|[**policyServiceListPermittedDestinations**](#policyservicelistpermitteddestinations) | **GET** /v2/vaults/{vaultId}/wallets/{walletId}/policy-rules/permitted-destinations | List permitted destinations|
|[**policyServiceListPermittedDestinations2**](#policyservicelistpermitteddestinations2) | **POST** /v2/vaults/{vaultId}/wallets/{walletId}/policy-rules/permitted-destinations:list | List permitted destinations|
|[**policyServiceListWalletLimits**](#policyservicelistwalletlimits) | **GET** /v2/vaults/{vaultId}/wallets/{walletId}/policy-rules/limits | List wallet limit policies|
|[**policyServiceListWalletLimits2**](#policyservicelistwalletlimits2) | **POST** /v2/vaults/{vaultId}/wallets/{walletId}/policy-rules/limits:list | List wallet limit policies|

# **policyServiceCreateWalletLimit**
> V2WalletLimit policyServiceCreateWalletLimit(policyServiceCreateWalletLimitRequest)

Create a wallet limit policy for the specified wallet

### Example

```typescript
import {
    PoliciesApi,
    Configuration,
    PolicyServiceCreateWalletLimitRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new PoliciesApi(configuration);

let vaultId: string; //The vault ID (default to undefined)
let walletId: string; //The wallet ID (default to undefined)
let policyServiceCreateWalletLimitRequest: PolicyServiceCreateWalletLimitRequest; //

const { status, data } = await apiInstance.policyServiceCreateWalletLimit(
    vaultId,
    walletId,
    policyServiceCreateWalletLimitRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **policyServiceCreateWalletLimitRequest** | **PolicyServiceCreateWalletLimitRequest**|  | |
| **vaultId** | [**string**] | The vault ID | defaults to undefined|
| **walletId** | [**string**] | The wallet ID | defaults to undefined|


### Return type

**V2WalletLimit**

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

# **policyServiceDeleteWalletLimit**
> object policyServiceDeleteWalletLimit()

Delete the specified wallet limit policy

### Example

```typescript
import {
    PoliciesApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new PoliciesApi(configuration);

let vaultId: string; //The vault ID (default to undefined)
let walletId: string; //The wallet ID (default to undefined)
let id: string; //The wallet limit policy ID (default to undefined)

const { status, data } = await apiInstance.policyServiceDeleteWalletLimit(
    vaultId,
    walletId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **vaultId** | [**string**] | The vault ID | defaults to undefined|
| **walletId** | [**string**] | The wallet ID | defaults to undefined|
| **id** | [**string**] | The wallet limit policy ID | defaults to undefined|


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

# **policyServiceGetWalletLimit**
> V2WalletLimit policyServiceGetWalletLimit()

Get the specified wallet limit policy

### Example

```typescript
import {
    PoliciesApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new PoliciesApi(configuration);

let vaultId: string; //The vault ID (default to undefined)
let walletId: string; //The wallet ID (default to undefined)
let id: string; //The wallet limit policy ID (default to undefined)

const { status, data } = await apiInstance.policyServiceGetWalletLimit(
    vaultId,
    walletId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **vaultId** | [**string**] | The vault ID | defaults to undefined|
| **walletId** | [**string**] | The wallet ID | defaults to undefined|
| **id** | [**string**] | The wallet limit policy ID | defaults to undefined|


### Return type

**V2WalletLimit**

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

# **policyServiceListGlobalWalletLimits**
> V2ListGlobalWalletLimitsResponse policyServiceListGlobalWalletLimits()

List all wallet limits within the organization

### Example

```typescript
import {
    PoliciesApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new PoliciesApi(configuration);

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
let filterVaultIdEq: string; //Exact match (optional) (default to undefined)
let filterVaultIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterVaultIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterVaultIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterVaultIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterVaultIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterVaultIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterVaultIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterWalletIdEq: string; //Exact match (optional) (default to undefined)
let filterWalletIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterWalletIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterWalletIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterWalletIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterWalletIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterWalletIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterWalletIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterAssetSymbolEq: string; //Exact match (optional) (default to undefined)
let filterAssetSymbolNotEq: string; //Not equal to (optional) (default to undefined)
let filterAssetSymbolContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterAssetSymbolStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterAssetSymbolEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterAssetSymbolIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterAssetSymbolNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterAssetSymbolIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterBlockchainEq: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //Exact blockchain match (optional) (default to undefined)
let filterBlockchainNotEq: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //Exclude this blockchain (optional) (default to undefined)
let filterBlockchainIn: Array<'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'>; //Blockchain is in this list (optional) (default to undefined)
let filterBlockchainNotIn: Array<'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'>; //Blockchain is not in this list (optional) (default to undefined)
let filterLimitType: 'PER_TX' | 'CONSTANT' | 'ROLLING_DURATION'; //Filter by limit type (optional) (default to undefined)
let filterStatus: 'LIMIT_CREATED' | 'LIMIT_ENABLED' | 'LIMIT_REJECTED' | 'LIMIT_DELETED' | 'LIMIT_ERROR' | 'LIMIT_CREATION_APPROVAL_PENDING' | 'LIMIT_CREATION_APPROVAL_COMPLETE' | 'LIMIT_DELETION_APPROVAL_PENDING' | 'LIMIT_DELETION_APPROVAL_COMPLETE'; //Filter by wallet limit status (optional) (default to undefined)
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
let search: string; //Case-insensitive search over wallet limit ID, vault ID, wallet ID, and asset symbol. (optional) (default to undefined)

const { status, data } = await apiInstance.policyServiceListGlobalWalletLimits(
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
    filterVaultIdEq,
    filterVaultIdNotEq,
    filterVaultIdContains,
    filterVaultIdStartsWith,
    filterVaultIdEndsWith,
    filterVaultIdIn,
    filterVaultIdNotIn,
    filterVaultIdIsNull,
    filterWalletIdEq,
    filterWalletIdNotEq,
    filterWalletIdContains,
    filterWalletIdStartsWith,
    filterWalletIdEndsWith,
    filterWalletIdIn,
    filterWalletIdNotIn,
    filterWalletIdIsNull,
    filterAssetSymbolEq,
    filterAssetSymbolNotEq,
    filterAssetSymbolContains,
    filterAssetSymbolStartsWith,
    filterAssetSymbolEndsWith,
    filterAssetSymbolIn,
    filterAssetSymbolNotIn,
    filterAssetSymbolIsNull,
    filterBlockchainEq,
    filterBlockchainNotEq,
    filterBlockchainIn,
    filterBlockchainNotIn,
    filterLimitType,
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
| **filterVaultIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterVaultIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterVaultIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterVaultIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterVaultIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterVaultIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterVaultIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterVaultIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterWalletIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterWalletIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterWalletIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterWalletIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterWalletIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterWalletIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterWalletIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterWalletIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterAssetSymbolEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterAssetSymbolNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterAssetSymbolContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterAssetSymbolStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterAssetSymbolEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterAssetSymbolIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterAssetSymbolNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterAssetSymbolIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterBlockchainEq** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Exact blockchain match | (optional) defaults to undefined|
| **filterBlockchainNotEq** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Exclude this blockchain | (optional) defaults to undefined|
| **filterBlockchainIn** | **Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Blockchain is in this list | (optional) defaults to undefined|
| **filterBlockchainNotIn** | **Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Blockchain is not in this list | (optional) defaults to undefined|
| **filterLimitType** | [**&#39;PER_TX&#39; | &#39;CONSTANT&#39; | &#39;ROLLING_DURATION&#39;**]**Array<&#39;PER_TX&#39; &#124; &#39;CONSTANT&#39; &#124; &#39;ROLLING_DURATION&#39;>** | Filter by limit type | (optional) defaults to undefined|
| **filterStatus** | [**&#39;LIMIT_CREATED&#39; | &#39;LIMIT_ENABLED&#39; | &#39;LIMIT_REJECTED&#39; | &#39;LIMIT_DELETED&#39; | &#39;LIMIT_ERROR&#39; | &#39;LIMIT_CREATION_APPROVAL_PENDING&#39; | &#39;LIMIT_CREATION_APPROVAL_COMPLETE&#39; | &#39;LIMIT_DELETION_APPROVAL_PENDING&#39; | &#39;LIMIT_DELETION_APPROVAL_COMPLETE&#39;**]**Array<&#39;LIMIT_CREATED&#39; &#124; &#39;LIMIT_ENABLED&#39; &#124; &#39;LIMIT_REJECTED&#39; &#124; &#39;LIMIT_DELETED&#39; &#124; &#39;LIMIT_ERROR&#39; &#124; &#39;LIMIT_CREATION_APPROVAL_PENDING&#39; &#124; &#39;LIMIT_CREATION_APPROVAL_COMPLETE&#39; &#124; &#39;LIMIT_DELETION_APPROVAL_PENDING&#39; &#124; &#39;LIMIT_DELETION_APPROVAL_COMPLETE&#39;>** | Filter by wallet limit status | (optional) defaults to undefined|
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
| **search** | [**string**] | Case-insensitive search over wallet limit ID, vault ID, wallet ID, and asset symbol. | (optional) defaults to undefined|


### Return type

**V2ListGlobalWalletLimitsResponse**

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

# **policyServiceListGlobalWalletLimits2**
> V2ListGlobalWalletLimitsResponse policyServiceListGlobalWalletLimits2(v2ListGlobalWalletLimitsRequest)

List all wallet limits within the organization

### Example

```typescript
import {
    PoliciesApi,
    Configuration,
    V2ListGlobalWalletLimitsRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new PoliciesApi(configuration);

let v2ListGlobalWalletLimitsRequest: V2ListGlobalWalletLimitsRequest; //

const { status, data } = await apiInstance.policyServiceListGlobalWalletLimits2(
    v2ListGlobalWalletLimitsRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2ListGlobalWalletLimitsRequest** | **V2ListGlobalWalletLimitsRequest**|  | |


### Return type

**V2ListGlobalWalletLimitsResponse**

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

# **policyServiceListPermittedDestinations**
> V2ListPermittedDestinationsResponse policyServiceListPermittedDestinations()

List all permitted destinations for this wallet

### Example

```typescript
import {
    PoliciesApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new PoliciesApi(configuration);

let vaultId: string; //The vault ID (default to undefined)
let walletId: string; //The wallet ID (default to undefined)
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
let filterMatcherType: 'USER' | 'API_CREDENTIAL' | 'COUNTERPARTY' | 'TRANSACTION_TYPE' | 'SIGN_FOR' | 'COUNTERPARTY_ID' | 'ADDRESS_ID' | 'WALLET_ID' | 'CHAIN_ID'; //Filter by destination matcher type (optional) (default to undefined)
let filterMatcherValueEq: string; //Exact match (optional) (default to undefined)
let filterMatcherValueNotEq: string; //Not equal to (optional) (default to undefined)
let filterMatcherValueContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterMatcherValueStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterMatcherValueEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterMatcherValueIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterMatcherValueNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterMatcherValueIsNull: boolean; //Check if field is null (optional) (default to undefined)
let search: string; //Case-insensitive search over permitted destination ID and matcher value. (optional) (default to undefined)

const { status, data } = await apiInstance.policyServiceListPermittedDestinations(
    vaultId,
    walletId,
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
    filterMatcherType,
    filterMatcherValueEq,
    filterMatcherValueNotEq,
    filterMatcherValueContains,
    filterMatcherValueStartsWith,
    filterMatcherValueEndsWith,
    filterMatcherValueIn,
    filterMatcherValueNotIn,
    filterMatcherValueIsNull,
    search
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **vaultId** | [**string**] | The vault ID | defaults to undefined|
| **walletId** | [**string**] | The wallet ID | defaults to undefined|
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
| **filterMatcherType** | [**&#39;USER&#39; | &#39;API_CREDENTIAL&#39; | &#39;COUNTERPARTY&#39; | &#39;TRANSACTION_TYPE&#39; | &#39;SIGN_FOR&#39; | &#39;COUNTERPARTY_ID&#39; | &#39;ADDRESS_ID&#39; | &#39;WALLET_ID&#39; | &#39;CHAIN_ID&#39;**]**Array<&#39;USER&#39; &#124; &#39;API_CREDENTIAL&#39; &#124; &#39;COUNTERPARTY&#39; &#124; &#39;TRANSACTION_TYPE&#39; &#124; &#39;SIGN_FOR&#39; &#124; &#39;COUNTERPARTY_ID&#39; &#124; &#39;ADDRESS_ID&#39; &#124; &#39;WALLET_ID&#39; &#124; &#39;CHAIN_ID&#39;>** | Filter by destination matcher type | (optional) defaults to undefined|
| **filterMatcherValueEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterMatcherValueNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterMatcherValueContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterMatcherValueStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterMatcherValueEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterMatcherValueIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterMatcherValueNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterMatcherValueIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **search** | [**string**] | Case-insensitive search over permitted destination ID and matcher value. | (optional) defaults to undefined|


### Return type

**V2ListPermittedDestinationsResponse**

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

# **policyServiceListPermittedDestinations2**
> V2ListPermittedDestinationsResponse policyServiceListPermittedDestinations2(policyServiceListPermittedDestinations2Request)

List all permitted destinations for this wallet

### Example

```typescript
import {
    PoliciesApi,
    Configuration,
    PolicyServiceListPermittedDestinations2Request
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new PoliciesApi(configuration);

let vaultId: string; //The vault ID (default to undefined)
let walletId: string; //The wallet ID (default to undefined)
let policyServiceListPermittedDestinations2Request: PolicyServiceListPermittedDestinations2Request; //

const { status, data } = await apiInstance.policyServiceListPermittedDestinations2(
    vaultId,
    walletId,
    policyServiceListPermittedDestinations2Request
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **policyServiceListPermittedDestinations2Request** | **PolicyServiceListPermittedDestinations2Request**|  | |
| **vaultId** | [**string**] | The vault ID | defaults to undefined|
| **walletId** | [**string**] | The wallet ID | defaults to undefined|


### Return type

**V2ListPermittedDestinationsResponse**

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

# **policyServiceListWalletLimits**
> V2ListWalletLimitsResponse policyServiceListWalletLimits()

List wallet limit policies for the specified wallet

### Example

```typescript
import {
    PoliciesApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new PoliciesApi(configuration);

let vaultId: string; //The vault ID (default to undefined)
let walletId: string; //The wallet ID (default to undefined)
let pageSize: number; //The number of results to return per page (default 50, max 1000) (optional) (default to undefined)
let pageToken: string; //The token to retrieve the next page of results (optional) (default to undefined)
let blockchain: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //Optional filter by blockchain. If not specified, returns policies for all blockchains. (optional) (default to undefined)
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
let filterWalletIdEq: string; //Exact match (optional) (default to undefined)
let filterWalletIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterWalletIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterWalletIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterWalletIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterWalletIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterWalletIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterWalletIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterAssetSymbolEq: string; //Exact match (optional) (default to undefined)
let filterAssetSymbolNotEq: string; //Not equal to (optional) (default to undefined)
let filterAssetSymbolContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterAssetSymbolStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterAssetSymbolEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterAssetSymbolIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterAssetSymbolNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterAssetSymbolIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterBlockchainEq: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //Exact blockchain match (optional) (default to undefined)
let filterBlockchainNotEq: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //Exclude this blockchain (optional) (default to undefined)
let filterBlockchainIn: Array<'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'>; //Blockchain is in this list (optional) (default to undefined)
let filterBlockchainNotIn: Array<'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'>; //Blockchain is not in this list (optional) (default to undefined)
let filterLimitType: 'PER_TX' | 'CONSTANT' | 'ROLLING_DURATION'; //Filter by limit type (optional) (default to undefined)
let filterStatus: 'LIMIT_CREATED' | 'LIMIT_ENABLED' | 'LIMIT_REJECTED' | 'LIMIT_DELETED' | 'LIMIT_ERROR' | 'LIMIT_CREATION_APPROVAL_PENDING' | 'LIMIT_CREATION_APPROVAL_COMPLETE' | 'LIMIT_DELETION_APPROVAL_PENDING' | 'LIMIT_DELETION_APPROVAL_COMPLETE'; //Filter by wallet limit status (optional) (default to undefined)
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
let search: string; //Case-insensitive search over wallet limit ID, vault ID, wallet ID, and asset symbol. (optional) (default to undefined)

const { status, data } = await apiInstance.policyServiceListWalletLimits(
    vaultId,
    walletId,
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
    filterWalletIdEq,
    filterWalletIdNotEq,
    filterWalletIdContains,
    filterWalletIdStartsWith,
    filterWalletIdEndsWith,
    filterWalletIdIn,
    filterWalletIdNotIn,
    filterWalletIdIsNull,
    filterAssetSymbolEq,
    filterAssetSymbolNotEq,
    filterAssetSymbolContains,
    filterAssetSymbolStartsWith,
    filterAssetSymbolEndsWith,
    filterAssetSymbolIn,
    filterAssetSymbolNotIn,
    filterAssetSymbolIsNull,
    filterBlockchainEq,
    filterBlockchainNotEq,
    filterBlockchainIn,
    filterBlockchainNotIn,
    filterLimitType,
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
| **vaultId** | [**string**] | The vault ID | defaults to undefined|
| **walletId** | [**string**] | The wallet ID | defaults to undefined|
| **pageSize** | [**number**] | The number of results to return per page (default 50, max 1000) | (optional) defaults to undefined|
| **pageToken** | [**string**] | The token to retrieve the next page of results | (optional) defaults to undefined|
| **blockchain** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Optional filter by blockchain. If not specified, returns policies for all blockchains. | (optional) defaults to undefined|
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
| **filterWalletIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterWalletIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterWalletIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterWalletIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterWalletIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterWalletIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterWalletIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterWalletIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterAssetSymbolEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterAssetSymbolNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterAssetSymbolContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterAssetSymbolStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterAssetSymbolEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterAssetSymbolIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterAssetSymbolNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterAssetSymbolIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterBlockchainEq** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Exact blockchain match | (optional) defaults to undefined|
| **filterBlockchainNotEq** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Exclude this blockchain | (optional) defaults to undefined|
| **filterBlockchainIn** | **Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Blockchain is in this list | (optional) defaults to undefined|
| **filterBlockchainNotIn** | **Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Blockchain is not in this list | (optional) defaults to undefined|
| **filterLimitType** | [**&#39;PER_TX&#39; | &#39;CONSTANT&#39; | &#39;ROLLING_DURATION&#39;**]**Array<&#39;PER_TX&#39; &#124; &#39;CONSTANT&#39; &#124; &#39;ROLLING_DURATION&#39;>** | Filter by limit type | (optional) defaults to undefined|
| **filterStatus** | [**&#39;LIMIT_CREATED&#39; | &#39;LIMIT_ENABLED&#39; | &#39;LIMIT_REJECTED&#39; | &#39;LIMIT_DELETED&#39; | &#39;LIMIT_ERROR&#39; | &#39;LIMIT_CREATION_APPROVAL_PENDING&#39; | &#39;LIMIT_CREATION_APPROVAL_COMPLETE&#39; | &#39;LIMIT_DELETION_APPROVAL_PENDING&#39; | &#39;LIMIT_DELETION_APPROVAL_COMPLETE&#39;**]**Array<&#39;LIMIT_CREATED&#39; &#124; &#39;LIMIT_ENABLED&#39; &#124; &#39;LIMIT_REJECTED&#39; &#124; &#39;LIMIT_DELETED&#39; &#124; &#39;LIMIT_ERROR&#39; &#124; &#39;LIMIT_CREATION_APPROVAL_PENDING&#39; &#124; &#39;LIMIT_CREATION_APPROVAL_COMPLETE&#39; &#124; &#39;LIMIT_DELETION_APPROVAL_PENDING&#39; &#124; &#39;LIMIT_DELETION_APPROVAL_COMPLETE&#39;>** | Filter by wallet limit status | (optional) defaults to undefined|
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
| **search** | [**string**] | Case-insensitive search over wallet limit ID, vault ID, wallet ID, and asset symbol. | (optional) defaults to undefined|


### Return type

**V2ListWalletLimitsResponse**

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

# **policyServiceListWalletLimits2**
> V2ListWalletLimitsResponse policyServiceListWalletLimits2(policyServiceListWalletLimits2Request)

List wallet limit policies for the specified wallet

### Example

```typescript
import {
    PoliciesApi,
    Configuration,
    PolicyServiceListWalletLimits2Request
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new PoliciesApi(configuration);

let vaultId: string; //The vault ID (default to undefined)
let walletId: string; //The wallet ID (default to undefined)
let policyServiceListWalletLimits2Request: PolicyServiceListWalletLimits2Request; //

const { status, data } = await apiInstance.policyServiceListWalletLimits2(
    vaultId,
    walletId,
    policyServiceListWalletLimits2Request
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **policyServiceListWalletLimits2Request** | **PolicyServiceListWalletLimits2Request**|  | |
| **vaultId** | [**string**] | The vault ID | defaults to undefined|
| **walletId** | [**string**] | The wallet ID | defaults to undefined|


### Return type

**V2ListWalletLimitsResponse**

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

