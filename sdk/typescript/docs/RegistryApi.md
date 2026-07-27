# RegistryApi

All URIs are relative to *https://api.sandbox.palisade.co*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**registryServiceCreateAsset**](#registryservicecreateasset) | **POST** /v2/registry/assets | Create an organization asset|
|[**registryServiceDisableAsset**](#registryservicedisableasset) | **POST** /v2/registry/assets/{id}:disable | Disable an organization asset|
|[**registryServiceEnableAsset**](#registryserviceenableasset) | **POST** /v2/registry/assets/{id}:enable | Enable an organization asset|
|[**registryServiceGetAsset**](#registryservicegetasset) | **GET** /v2/registry/assets/{id} | Get an asset|
|[**registryServiceGetBlockchain**](#registryservicegetblockchain) | **GET** /v2/registry/blockchains/{id} | Get a blockchain|
|[**registryServiceGetCurrency**](#registryservicegetcurrency) | **GET** /v2/registry/currencies/{code} | Get a currency|
|[**registryServiceListAssets**](#registryservicelistassets) | **GET** /v2/registry/assets | List assets|
|[**registryServiceListBlockchains**](#registryservicelistblockchains) | **GET** /v2/registry/blockchains | List blockchains|
|[**registryServiceListCurrencies**](#registryservicelistcurrencies) | **GET** /v2/registry/currencies | List currencies|
|[**registryServiceUpdateAsset**](#registryserviceupdateasset) | **PATCH** /v2/registry/assets/{id} | Update an organization asset|

# **registryServiceCreateAsset**
> Commonv2Asset registryServiceCreateAsset(v2CreateAssetRequest)

Create an organization-scoped registry asset. Global registry assets are not changed.

### Example

```typescript
import {
    RegistryApi,
    Configuration,
    V2CreateAssetRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RegistryApi(configuration);

let v2CreateAssetRequest: V2CreateAssetRequest; //

const { status, data } = await apiInstance.registryServiceCreateAsset(
    v2CreateAssetRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2CreateAssetRequest** | **V2CreateAssetRequest**|  | |


### Return type

**Commonv2Asset**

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

# **registryServiceDisableAsset**
> Commonv2Asset registryServiceDisableAsset()

Disable an organization-scoped registry asset without deleting historical lookup data.

### Example

```typescript
import {
    RegistryApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RegistryApi(configuration);

let id: string; //Organization-scoped asset ID to disable (default to undefined)

const { status, data } = await apiInstance.registryServiceDisableAsset(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | Organization-scoped asset ID to disable | defaults to undefined|


### Return type

**Commonv2Asset**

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

# **registryServiceEnableAsset**
> Commonv2Asset registryServiceEnableAsset()

Enable an organization-scoped registry asset.

### Example

```typescript
import {
    RegistryApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RegistryApi(configuration);

let id: string; //Organization-scoped asset ID to enable (default to undefined)

const { status, data } = await apiInstance.registryServiceEnableAsset(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | Organization-scoped asset ID to enable | defaults to undefined|


### Return type

**Commonv2Asset**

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

# **registryServiceGetAsset**
> Commonv2Asset registryServiceGetAsset()

Get asset configuration by ID

### Example

```typescript
import {
    RegistryApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RegistryApi(configuration);

let id: string; //Asset ID in format blockchain:contract:symbol (default to undefined)

const { status, data } = await apiInstance.registryServiceGetAsset(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | Asset ID in format blockchain:contract:symbol | defaults to undefined|


### Return type

**Commonv2Asset**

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

# **registryServiceGetBlockchain**
> V2BlockchainSummary registryServiceGetBlockchain()

Get blockchain configuration by ID

### Example

```typescript
import {
    RegistryApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RegistryApi(configuration);

let id: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //The blockchain ID to retrieve (default to undefined)

const { status, data } = await apiInstance.registryServiceGetBlockchain(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | The blockchain ID to retrieve | defaults to undefined|


### Return type

**V2BlockchainSummary**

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

# **registryServiceGetCurrency**
> V2Currency registryServiceGetCurrency()

Get currency configuration by code

### Example

```typescript
import {
    RegistryApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RegistryApi(configuration);

let code: string; //ISO 4217 currency code (default to undefined)

const { status, data } = await apiInstance.registryServiceGetCurrency(
    code
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **code** | [**string**] | ISO 4217 currency code | defaults to undefined|


### Return type

**V2Currency**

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

# **registryServiceListAssets**
> V2ListAssetsResponse registryServiceListAssets()

List assets with pagination, filtering, search, and allowlisted sorting. Sortable order_by values: symbol, name, blockchain, contract_address, source, enabled, vetted, standard, created_at, updated_at.

### Example

```typescript
import {
    RegistryApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RegistryApi(configuration);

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
let filterSymbolEq: string; //Exact match (optional) (default to undefined)
let filterSymbolNotEq: string; //Not equal to (optional) (default to undefined)
let filterSymbolContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterSymbolStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterSymbolEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterSymbolIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterSymbolNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterSymbolIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterNameEq: string; //Exact match (optional) (default to undefined)
let filterNameNotEq: string; //Not equal to (optional) (default to undefined)
let filterNameContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterNameStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterNameEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterNameIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterNameNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterNameIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterBlockchainEq: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //Exact blockchain match (optional) (default to undefined)
let filterBlockchainNotEq: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //Exclude this blockchain (optional) (default to undefined)
let filterBlockchainIn: Array<'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'>; //Blockchain is in this list (optional) (default to undefined)
let filterBlockchainNotIn: Array<'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'>; //Blockchain is not in this list (optional) (default to undefined)
let filterStandardEq: 'NATIVE' | 'ERC20' | 'ISSUED_CURRENCY' | 'ERC721' | 'SPL' | 'CUSTOM'; //Exact asset standard match (optional) (default to undefined)
let filterStandardNotEq: 'NATIVE' | 'ERC20' | 'ISSUED_CURRENCY' | 'ERC721' | 'SPL' | 'CUSTOM'; //Exclude this asset standard (optional) (default to undefined)
let filterStandardIn: Array<'NATIVE' | 'ERC20' | 'ISSUED_CURRENCY' | 'ERC721' | 'SPL' | 'CUSTOM'>; //Asset standard is in this list (optional) (default to undefined)
let filterStandardNotIn: Array<'NATIVE' | 'ERC20' | 'ISSUED_CURRENCY' | 'ERC721' | 'SPL' | 'CUSTOM'>; //Asset standard is not in this list (optional) (default to undefined)
let filterContractEq: string; //Exact match (optional) (default to undefined)
let filterContractNotEq: string; //Not equal to (optional) (default to undefined)
let filterContractContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterContractStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterContractEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterContractIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterContractNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterContractIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterSourceEq: 'ASSET_SOURCE_LEGACY' | 'ASSET_SOURCE_AUTO' | 'ASSET_SOURCE_COINGECKO' | 'ASSET_SOURCE_PALISADE' | 'ASSET_SOURCE_CUSTOMER'; //Exact asset source match   - ASSET_SOURCE_LEGACY: Legacy entries  - ASSET_SOURCE_AUTO: Auto-generated  - ASSET_SOURCE_COINGECKO: From CoinGecko sync  - ASSET_SOURCE_PALISADE: Admin entries  - ASSET_SOURCE_CUSTOMER: Customer entries (optional) (default to undefined)
let filterSourceNotEq: 'ASSET_SOURCE_LEGACY' | 'ASSET_SOURCE_AUTO' | 'ASSET_SOURCE_COINGECKO' | 'ASSET_SOURCE_PALISADE' | 'ASSET_SOURCE_CUSTOMER'; //Exclude this asset source   - ASSET_SOURCE_LEGACY: Legacy entries  - ASSET_SOURCE_AUTO: Auto-generated  - ASSET_SOURCE_COINGECKO: From CoinGecko sync  - ASSET_SOURCE_PALISADE: Admin entries  - ASSET_SOURCE_CUSTOMER: Customer entries (optional) (default to undefined)
let filterSourceIn: Array<'ASSET_SOURCE_LEGACY' | 'ASSET_SOURCE_AUTO' | 'ASSET_SOURCE_COINGECKO' | 'ASSET_SOURCE_PALISADE' | 'ASSET_SOURCE_CUSTOMER'>; //Asset source is in this list   - ASSET_SOURCE_LEGACY: Legacy entries  - ASSET_SOURCE_AUTO: Auto-generated  - ASSET_SOURCE_COINGECKO: From CoinGecko sync  - ASSET_SOURCE_PALISADE: Admin entries  - ASSET_SOURCE_CUSTOMER: Customer entries (optional) (default to undefined)
let filterSourceNotIn: Array<'ASSET_SOURCE_LEGACY' | 'ASSET_SOURCE_AUTO' | 'ASSET_SOURCE_COINGECKO' | 'ASSET_SOURCE_PALISADE' | 'ASSET_SOURCE_CUSTOMER'>; //Asset source is not in this list   - ASSET_SOURCE_LEGACY: Legacy entries  - ASSET_SOURCE_AUTO: Auto-generated  - ASSET_SOURCE_COINGECKO: From CoinGecko sync  - ASSET_SOURCE_PALISADE: Admin entries  - ASSET_SOURCE_CUSTOMER: Customer entries (optional) (default to undefined)
let filterEnabledEq: boolean; //Equals (optional) (default to undefined)
let filterEnabledIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterVettedEq: boolean; //Equals (optional) (default to undefined)
let filterVettedIsNull: boolean; //Check if field is null (optional) (default to undefined)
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
let filterCoingeckoIdEq: string; //Exact match (optional) (default to undefined)
let filterCoingeckoIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterCoingeckoIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterCoingeckoIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterCoingeckoIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterCoingeckoIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterCoingeckoIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterCoingeckoIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
let search: string; //Case-insensitive search over symbol, name, asset ID, contract address, blockchain name, and source label. (optional) (default to undefined)

const { status, data } = await apiInstance.registryServiceListAssets(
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
    filterSymbolEq,
    filterSymbolNotEq,
    filterSymbolContains,
    filterSymbolStartsWith,
    filterSymbolEndsWith,
    filterSymbolIn,
    filterSymbolNotIn,
    filterSymbolIsNull,
    filterNameEq,
    filterNameNotEq,
    filterNameContains,
    filterNameStartsWith,
    filterNameEndsWith,
    filterNameIn,
    filterNameNotIn,
    filterNameIsNull,
    filterBlockchainEq,
    filterBlockchainNotEq,
    filterBlockchainIn,
    filterBlockchainNotIn,
    filterStandardEq,
    filterStandardNotEq,
    filterStandardIn,
    filterStandardNotIn,
    filterContractEq,
    filterContractNotEq,
    filterContractContains,
    filterContractStartsWith,
    filterContractEndsWith,
    filterContractIn,
    filterContractNotIn,
    filterContractIsNull,
    filterSourceEq,
    filterSourceNotEq,
    filterSourceIn,
    filterSourceNotIn,
    filterEnabledEq,
    filterEnabledIsNull,
    filterVettedEq,
    filterVettedIsNull,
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
    filterCoingeckoIdEq,
    filterCoingeckoIdNotEq,
    filterCoingeckoIdContains,
    filterCoingeckoIdStartsWith,
    filterCoingeckoIdEndsWith,
    filterCoingeckoIdIn,
    filterCoingeckoIdNotIn,
    filterCoingeckoIdIsNull,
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
| **filterSymbolEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterSymbolNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterSymbolContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterSymbolStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterSymbolEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterSymbolIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterSymbolNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterSymbolIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterNameEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterNameNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterNameContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterNameStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterNameEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterNameIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterNameNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterNameIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterBlockchainEq** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Exact blockchain match | (optional) defaults to undefined|
| **filterBlockchainNotEq** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Exclude this blockchain | (optional) defaults to undefined|
| **filterBlockchainIn** | **Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Blockchain is in this list | (optional) defaults to undefined|
| **filterBlockchainNotIn** | **Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Blockchain is not in this list | (optional) defaults to undefined|
| **filterStandardEq** | [**&#39;NATIVE&#39; | &#39;ERC20&#39; | &#39;ISSUED_CURRENCY&#39; | &#39;ERC721&#39; | &#39;SPL&#39; | &#39;CUSTOM&#39;**]**Array<&#39;NATIVE&#39; &#124; &#39;ERC20&#39; &#124; &#39;ISSUED_CURRENCY&#39; &#124; &#39;ERC721&#39; &#124; &#39;SPL&#39; &#124; &#39;CUSTOM&#39;>** | Exact asset standard match | (optional) defaults to undefined|
| **filterStandardNotEq** | [**&#39;NATIVE&#39; | &#39;ERC20&#39; | &#39;ISSUED_CURRENCY&#39; | &#39;ERC721&#39; | &#39;SPL&#39; | &#39;CUSTOM&#39;**]**Array<&#39;NATIVE&#39; &#124; &#39;ERC20&#39; &#124; &#39;ISSUED_CURRENCY&#39; &#124; &#39;ERC721&#39; &#124; &#39;SPL&#39; &#124; &#39;CUSTOM&#39;>** | Exclude this asset standard | (optional) defaults to undefined|
| **filterStandardIn** | **Array<&#39;NATIVE&#39; &#124; &#39;ERC20&#39; &#124; &#39;ISSUED_CURRENCY&#39; &#124; &#39;ERC721&#39; &#124; &#39;SPL&#39; &#124; &#39;CUSTOM&#39;>** | Asset standard is in this list | (optional) defaults to undefined|
| **filterStandardNotIn** | **Array<&#39;NATIVE&#39; &#124; &#39;ERC20&#39; &#124; &#39;ISSUED_CURRENCY&#39; &#124; &#39;ERC721&#39; &#124; &#39;SPL&#39; &#124; &#39;CUSTOM&#39;>** | Asset standard is not in this list | (optional) defaults to undefined|
| **filterContractEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterContractNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterContractContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterContractStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterContractEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterContractIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterContractNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterContractIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterSourceEq** | [**&#39;ASSET_SOURCE_LEGACY&#39; | &#39;ASSET_SOURCE_AUTO&#39; | &#39;ASSET_SOURCE_COINGECKO&#39; | &#39;ASSET_SOURCE_PALISADE&#39; | &#39;ASSET_SOURCE_CUSTOMER&#39;**]**Array<&#39;ASSET_SOURCE_LEGACY&#39; &#124; &#39;ASSET_SOURCE_AUTO&#39; &#124; &#39;ASSET_SOURCE_COINGECKO&#39; &#124; &#39;ASSET_SOURCE_PALISADE&#39; &#124; &#39;ASSET_SOURCE_CUSTOMER&#39;>** | Exact asset source match   - ASSET_SOURCE_LEGACY: Legacy entries  - ASSET_SOURCE_AUTO: Auto-generated  - ASSET_SOURCE_COINGECKO: From CoinGecko sync  - ASSET_SOURCE_PALISADE: Admin entries  - ASSET_SOURCE_CUSTOMER: Customer entries | (optional) defaults to undefined|
| **filterSourceNotEq** | [**&#39;ASSET_SOURCE_LEGACY&#39; | &#39;ASSET_SOURCE_AUTO&#39; | &#39;ASSET_SOURCE_COINGECKO&#39; | &#39;ASSET_SOURCE_PALISADE&#39; | &#39;ASSET_SOURCE_CUSTOMER&#39;**]**Array<&#39;ASSET_SOURCE_LEGACY&#39; &#124; &#39;ASSET_SOURCE_AUTO&#39; &#124; &#39;ASSET_SOURCE_COINGECKO&#39; &#124; &#39;ASSET_SOURCE_PALISADE&#39; &#124; &#39;ASSET_SOURCE_CUSTOMER&#39;>** | Exclude this asset source   - ASSET_SOURCE_LEGACY: Legacy entries  - ASSET_SOURCE_AUTO: Auto-generated  - ASSET_SOURCE_COINGECKO: From CoinGecko sync  - ASSET_SOURCE_PALISADE: Admin entries  - ASSET_SOURCE_CUSTOMER: Customer entries | (optional) defaults to undefined|
| **filterSourceIn** | **Array<&#39;ASSET_SOURCE_LEGACY&#39; &#124; &#39;ASSET_SOURCE_AUTO&#39; &#124; &#39;ASSET_SOURCE_COINGECKO&#39; &#124; &#39;ASSET_SOURCE_PALISADE&#39; &#124; &#39;ASSET_SOURCE_CUSTOMER&#39;>** | Asset source is in this list   - ASSET_SOURCE_LEGACY: Legacy entries  - ASSET_SOURCE_AUTO: Auto-generated  - ASSET_SOURCE_COINGECKO: From CoinGecko sync  - ASSET_SOURCE_PALISADE: Admin entries  - ASSET_SOURCE_CUSTOMER: Customer entries | (optional) defaults to undefined|
| **filterSourceNotIn** | **Array<&#39;ASSET_SOURCE_LEGACY&#39; &#124; &#39;ASSET_SOURCE_AUTO&#39; &#124; &#39;ASSET_SOURCE_COINGECKO&#39; &#124; &#39;ASSET_SOURCE_PALISADE&#39; &#124; &#39;ASSET_SOURCE_CUSTOMER&#39;>** | Asset source is not in this list   - ASSET_SOURCE_LEGACY: Legacy entries  - ASSET_SOURCE_AUTO: Auto-generated  - ASSET_SOURCE_COINGECKO: From CoinGecko sync  - ASSET_SOURCE_PALISADE: Admin entries  - ASSET_SOURCE_CUSTOMER: Customer entries | (optional) defaults to undefined|
| **filterEnabledEq** | [**boolean**] | Equals | (optional) defaults to undefined|
| **filterEnabledIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterVettedEq** | [**boolean**] | Equals | (optional) defaults to undefined|
| **filterVettedIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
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
| **filterCoingeckoIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterCoingeckoIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterCoingeckoIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterCoingeckoIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterCoingeckoIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterCoingeckoIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterCoingeckoIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterCoingeckoIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **search** | [**string**] | Case-insensitive search over symbol, name, asset ID, contract address, blockchain name, and source label. | (optional) defaults to undefined|


### Return type

**V2ListAssetsResponse**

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

# **registryServiceListBlockchains**
> V2ListBlockchainsResponse registryServiceListBlockchains()

List blockchains with pagination.

### Example

```typescript
import {
    RegistryApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RegistryApi(configuration);

let paginationPageSize: number; //Number of results per page (default 50, max 1000) (optional) (default to undefined)
let paginationPageToken: string; //Token for pagination from previous response (optional) (default to undefined)
let paginationOrderBy: string; //Field to order results by (optional) (default to undefined)
let paginationOrder: 'SORT_ORDER_ASC' | 'SORT_ORDER_DESC'; //Sort order (ASC or DESC) (optional) (default to undefined)

const { status, data } = await apiInstance.registryServiceListBlockchains(
    paginationPageSize,
    paginationPageToken,
    paginationOrderBy,
    paginationOrder
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **paginationPageSize** | [**number**] | Number of results per page (default 50, max 1000) | (optional) defaults to undefined|
| **paginationPageToken** | [**string**] | Token for pagination from previous response | (optional) defaults to undefined|
| **paginationOrderBy** | [**string**] | Field to order results by | (optional) defaults to undefined|
| **paginationOrder** | [**&#39;SORT_ORDER_ASC&#39; | &#39;SORT_ORDER_DESC&#39;**]**Array<&#39;SORT_ORDER_ASC&#39; &#124; &#39;SORT_ORDER_DESC&#39;>** | Sort order (ASC or DESC) | (optional) defaults to undefined|


### Return type

**V2ListBlockchainsResponse**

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

# **registryServiceListCurrencies**
> V2ListCurrenciesResponse registryServiceListCurrencies()

List currencies with pagination.

### Example

```typescript
import {
    RegistryApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RegistryApi(configuration);

let paginationPageSize: number; //Number of results per page (default 50, max 1000) (optional) (default to undefined)
let paginationPageToken: string; //Token for pagination from previous response (optional) (default to undefined)
let paginationOrderBy: string; //Field to order results by (optional) (default to undefined)
let paginationOrder: 'SORT_ORDER_ASC' | 'SORT_ORDER_DESC'; //Sort order (ASC or DESC) (optional) (default to undefined)

const { status, data } = await apiInstance.registryServiceListCurrencies(
    paginationPageSize,
    paginationPageToken,
    paginationOrderBy,
    paginationOrder
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **paginationPageSize** | [**number**] | Number of results per page (default 50, max 1000) | (optional) defaults to undefined|
| **paginationPageToken** | [**string**] | Token for pagination from previous response | (optional) defaults to undefined|
| **paginationOrderBy** | [**string**] | Field to order results by | (optional) defaults to undefined|
| **paginationOrder** | [**&#39;SORT_ORDER_ASC&#39; | &#39;SORT_ORDER_DESC&#39;**]**Array<&#39;SORT_ORDER_ASC&#39; &#124; &#39;SORT_ORDER_DESC&#39;>** | Sort order (ASC or DESC) | (optional) defaults to undefined|


### Return type

**V2ListCurrenciesResponse**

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

# **registryServiceUpdateAsset**
> Commonv2Asset registryServiceUpdateAsset(registryServiceUpdateAssetRequest)

Update safe metadata for an organization-scoped registry asset. Asset identity fields cannot be changed.

### Example

```typescript
import {
    RegistryApi,
    Configuration,
    RegistryServiceUpdateAssetRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RegistryApi(configuration);

let id: string; //Organization-scoped asset ID to update (default to undefined)
let registryServiceUpdateAssetRequest: RegistryServiceUpdateAssetRequest; //

const { status, data } = await apiInstance.registryServiceUpdateAsset(
    id,
    registryServiceUpdateAssetRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **registryServiceUpdateAssetRequest** | **RegistryServiceUpdateAssetRequest**|  | |
| **id** | [**string**] | Organization-scoped asset ID to update | defaults to undefined|


### Return type

**Commonv2Asset**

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

