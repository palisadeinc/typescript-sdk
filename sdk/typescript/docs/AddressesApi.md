# AddressesApi

All URIs are relative to *https://api.sandbox.palisade.co*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**counterpartyServiceCreateAddress**](#counterpartyservicecreateaddress) | **POST** /v2/counterparties/{counterpartyId}/addresses | Create addresses|
|[**counterpartyServiceDeleteAddress**](#counterpartyservicedeleteaddress) | **DELETE** /v2/counterparties/{counterpartyId}/addresses/{addressId} | Delete addresses|
|[**counterpartyServiceGetAddress**](#counterpartyservicegetaddress) | **GET** /v2/counterparties/{counterpartyId}/addresses/{addressId} | Get addresses|
|[**counterpartyServiceListAddresses**](#counterpartyservicelistaddresses) | **GET** /v2/counterparties/{counterpartyId}/addresses | List counterparty addresses|
|[**counterpartyServiceListAddresses2**](#counterpartyservicelistaddresses2) | **POST** /v2/counterparties/{counterpartyId}/addresses:list | List counterparty addresses|
|[**counterpartyServiceListGlobalAddresses**](#counterpartyservicelistglobaladdresses) | **GET** /v2/addresses | List organization addresses|
|[**counterpartyServiceListGlobalAddresses2**](#counterpartyservicelistglobaladdresses2) | **POST** /v2/addresses:list | List organization addresses|

# **counterpartyServiceCreateAddress**
> Counterpartyv2Address counterpartyServiceCreateAddress(counterpartyServiceCreateAddressRequest)

Create a new address

### Example

```typescript
import {
    AddressesApi,
    Configuration,
    CounterpartyServiceCreateAddressRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AddressesApi(configuration);

let counterpartyId: string; //The counterparty ID (default to undefined)
let counterpartyServiceCreateAddressRequest: CounterpartyServiceCreateAddressRequest; //

const { status, data } = await apiInstance.counterpartyServiceCreateAddress(
    counterpartyId,
    counterpartyServiceCreateAddressRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **counterpartyServiceCreateAddressRequest** | **CounterpartyServiceCreateAddressRequest**|  | |
| **counterpartyId** | [**string**] | The counterparty ID | defaults to undefined|


### Return type

**Counterpartyv2Address**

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

# **counterpartyServiceDeleteAddress**
> object counterpartyServiceDeleteAddress()

Delete an address

### Example

```typescript
import {
    AddressesApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AddressesApi(configuration);

let counterpartyId: string; //The counterparty ID (default to undefined)
let addressId: string; //The address ID (default to undefined)

const { status, data } = await apiInstance.counterpartyServiceDeleteAddress(
    counterpartyId,
    addressId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **counterpartyId** | [**string**] | The counterparty ID | defaults to undefined|
| **addressId** | [**string**] | The address ID | defaults to undefined|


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

# **counterpartyServiceGetAddress**
> Counterpartyv2Address counterpartyServiceGetAddress()

Get an address

### Example

```typescript
import {
    AddressesApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AddressesApi(configuration);

let counterpartyId: string; //The counterparty ID (default to undefined)
let addressId: string; //The address ID (default to undefined)

const { status, data } = await apiInstance.counterpartyServiceGetAddress(
    counterpartyId,
    addressId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **counterpartyId** | [**string**] | The counterparty ID | defaults to undefined|
| **addressId** | [**string**] | The address ID | defaults to undefined|


### Return type

**Counterpartyv2Address**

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

# **counterpartyServiceListAddresses**
> V2ListAddressesResponse counterpartyServiceListAddresses()

List all addresses within a counterparty

### Example

```typescript
import {
    AddressesApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AddressesApi(configuration);

let counterpartyId: string; //The counterparty ID (default to undefined)
let pageSize: number; //The number of results to return per page (default 50, max 100) (optional) (default to undefined)
let pageToken: string; //The token to retrieve the next page of results (optional) (default to undefined)
let paginationPageSize: number; //Number of results per page (default 50, max 1000) (optional) (default to undefined)
let paginationPageToken: string; //Token for pagination from previous response (optional) (default to undefined)
let paginationOrderBy: string; //Field to order results by (optional) (default to undefined)
let paginationOrder: 'SORT_ORDER_ASC' | 'SORT_ORDER_DESC'; //Sort order (ASC or DESC) (optional) (default to undefined)
let filterAddressIdEq: string; //Exact match (optional) (default to undefined)
let filterAddressIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterAddressIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterAddressIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterAddressIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterAddressIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterAddressIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterAddressIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterCounterpartyIdEq: string; //Exact match (optional) (default to undefined)
let filterCounterpartyIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterCounterpartyIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterCounterpartyIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterCounterpartyIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterCounterpartyIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterCounterpartyIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterCounterpartyIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterAddressEq: string; //Exact match (optional) (default to undefined)
let filterAddressNotEq: string; //Not equal to (optional) (default to undefined)
let filterAddressContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterAddressStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterAddressEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterAddressIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterAddressNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterAddressIsNull: boolean; //Check if field is null (optional) (default to undefined)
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
let filterStatus: 'CREATED' | 'ENABLED' | 'REJECTED' | 'DELETED' | 'ERROR' | 'COMPLIANCE_PENDING' | 'COMPLIANCE_COMPLETE' | 'CREATION_APPROVAL_PENDING' | 'CREATION_APPROVAL_COMPLETE' | 'DELETION_APPROVAL_PENDING' | 'DELETION_APPROVAL_COMPLETE'; //Filter by address status (optional) (default to undefined)
let filterActiveEq: boolean; //Equals (optional) (default to undefined)
let filterActiveIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterBlockchainEq: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //Exact blockchain match (optional) (default to undefined)
let filterBlockchainNotEq: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //Exclude this blockchain (optional) (default to undefined)
let filterBlockchainIn: Array<'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'>; //Blockchain is in this list (optional) (default to undefined)
let filterBlockchainNotIn: Array<'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'>; //Blockchain is not in this list (optional) (default to undefined)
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
let search: string; //Case-insensitive search over address ID, on-chain address, name, and description. (optional) (default to undefined)

const { status, data } = await apiInstance.counterpartyServiceListAddresses(
    counterpartyId,
    pageSize,
    pageToken,
    paginationPageSize,
    paginationPageToken,
    paginationOrderBy,
    paginationOrder,
    filterAddressIdEq,
    filterAddressIdNotEq,
    filterAddressIdContains,
    filterAddressIdStartsWith,
    filterAddressIdEndsWith,
    filterAddressIdIn,
    filterAddressIdNotIn,
    filterAddressIdIsNull,
    filterCounterpartyIdEq,
    filterCounterpartyIdNotEq,
    filterCounterpartyIdContains,
    filterCounterpartyIdStartsWith,
    filterCounterpartyIdEndsWith,
    filterCounterpartyIdIn,
    filterCounterpartyIdNotIn,
    filterCounterpartyIdIsNull,
    filterAddressEq,
    filterAddressNotEq,
    filterAddressContains,
    filterAddressStartsWith,
    filterAddressEndsWith,
    filterAddressIn,
    filterAddressNotIn,
    filterAddressIsNull,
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
    filterStatus,
    filterActiveEq,
    filterActiveIsNull,
    filterBlockchainEq,
    filterBlockchainNotEq,
    filterBlockchainIn,
    filterBlockchainNotIn,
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
| **counterpartyId** | [**string**] | The counterparty ID | defaults to undefined|
| **pageSize** | [**number**] | The number of results to return per page (default 50, max 100) | (optional) defaults to undefined|
| **pageToken** | [**string**] | The token to retrieve the next page of results | (optional) defaults to undefined|
| **paginationPageSize** | [**number**] | Number of results per page (default 50, max 1000) | (optional) defaults to undefined|
| **paginationPageToken** | [**string**] | Token for pagination from previous response | (optional) defaults to undefined|
| **paginationOrderBy** | [**string**] | Field to order results by | (optional) defaults to undefined|
| **paginationOrder** | [**&#39;SORT_ORDER_ASC&#39; | &#39;SORT_ORDER_DESC&#39;**]**Array<&#39;SORT_ORDER_ASC&#39; &#124; &#39;SORT_ORDER_DESC&#39;>** | Sort order (ASC or DESC) | (optional) defaults to undefined|
| **filterAddressIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterAddressIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterAddressIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterAddressIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterAddressIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterAddressIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterAddressIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterAddressIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterCounterpartyIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterCounterpartyIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterCounterpartyIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterCounterpartyIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterCounterpartyIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterCounterpartyIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterCounterpartyIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterCounterpartyIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterAddressEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterAddressNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterAddressContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterAddressStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterAddressEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterAddressIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterAddressNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterAddressIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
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
| **filterStatus** | [**&#39;CREATED&#39; | &#39;ENABLED&#39; | &#39;REJECTED&#39; | &#39;DELETED&#39; | &#39;ERROR&#39; | &#39;COMPLIANCE_PENDING&#39; | &#39;COMPLIANCE_COMPLETE&#39; | &#39;CREATION_APPROVAL_PENDING&#39; | &#39;CREATION_APPROVAL_COMPLETE&#39; | &#39;DELETION_APPROVAL_PENDING&#39; | &#39;DELETION_APPROVAL_COMPLETE&#39;**]**Array<&#39;CREATED&#39; &#124; &#39;ENABLED&#39; &#124; &#39;REJECTED&#39; &#124; &#39;DELETED&#39; &#124; &#39;ERROR&#39; &#124; &#39;COMPLIANCE_PENDING&#39; &#124; &#39;COMPLIANCE_COMPLETE&#39; &#124; &#39;CREATION_APPROVAL_PENDING&#39; &#124; &#39;CREATION_APPROVAL_COMPLETE&#39; &#124; &#39;DELETION_APPROVAL_PENDING&#39; &#124; &#39;DELETION_APPROVAL_COMPLETE&#39;>** | Filter by address status | (optional) defaults to undefined|
| **filterActiveEq** | [**boolean**] | Equals | (optional) defaults to undefined|
| **filterActiveIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterBlockchainEq** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Exact blockchain match | (optional) defaults to undefined|
| **filterBlockchainNotEq** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Exclude this blockchain | (optional) defaults to undefined|
| **filterBlockchainIn** | **Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Blockchain is in this list | (optional) defaults to undefined|
| **filterBlockchainNotIn** | **Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Blockchain is not in this list | (optional) defaults to undefined|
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
| **search** | [**string**] | Case-insensitive search over address ID, on-chain address, name, and description. | (optional) defaults to undefined|


### Return type

**V2ListAddressesResponse**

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

# **counterpartyServiceListAddresses2**
> V2ListAddressesResponse counterpartyServiceListAddresses2(counterpartyServiceListAddresses2Request)

List all addresses within a counterparty

### Example

```typescript
import {
    AddressesApi,
    Configuration,
    CounterpartyServiceListAddresses2Request
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AddressesApi(configuration);

let counterpartyId: string; //The counterparty ID (default to undefined)
let counterpartyServiceListAddresses2Request: CounterpartyServiceListAddresses2Request; //

const { status, data } = await apiInstance.counterpartyServiceListAddresses2(
    counterpartyId,
    counterpartyServiceListAddresses2Request
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **counterpartyServiceListAddresses2Request** | **CounterpartyServiceListAddresses2Request**|  | |
| **counterpartyId** | [**string**] | The counterparty ID | defaults to undefined|


### Return type

**V2ListAddressesResponse**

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

# **counterpartyServiceListGlobalAddresses**
> V2ListGlobalAddressesResponse counterpartyServiceListGlobalAddresses()

List all addresses within the organization

### Example

```typescript
import {
    AddressesApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AddressesApi(configuration);

let pageSize: number; //The number of results to return per page (default 50, max 1000) (optional) (default to undefined)
let pageToken: string; //The token to retrieve the next page of results (optional) (default to undefined)
let address: string; //The on-chain address to search for (optional) (default to undefined)
let paginationPageSize: number; //Number of results per page (default 50, max 1000) (optional) (default to undefined)
let paginationPageToken: string; //Token for pagination from previous response (optional) (default to undefined)
let paginationOrderBy: string; //Field to order results by (optional) (default to undefined)
let paginationOrder: 'SORT_ORDER_ASC' | 'SORT_ORDER_DESC'; //Sort order (ASC or DESC) (optional) (default to undefined)
let filterAddressIdEq: string; //Exact match (optional) (default to undefined)
let filterAddressIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterAddressIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterAddressIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterAddressIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterAddressIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterAddressIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterAddressIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterCounterpartyIdEq: string; //Exact match (optional) (default to undefined)
let filterCounterpartyIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterCounterpartyIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterCounterpartyIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterCounterpartyIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterCounterpartyIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterCounterpartyIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterCounterpartyIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterAddressEq: string; //Exact match (optional) (default to undefined)
let filterAddressNotEq: string; //Not equal to (optional) (default to undefined)
let filterAddressContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterAddressStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterAddressEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterAddressIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterAddressNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterAddressIsNull: boolean; //Check if field is null (optional) (default to undefined)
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
let filterStatus: 'CREATED' | 'ENABLED' | 'REJECTED' | 'DELETED' | 'ERROR' | 'COMPLIANCE_PENDING' | 'COMPLIANCE_COMPLETE' | 'CREATION_APPROVAL_PENDING' | 'CREATION_APPROVAL_COMPLETE' | 'DELETION_APPROVAL_PENDING' | 'DELETION_APPROVAL_COMPLETE'; //Filter by address status (optional) (default to undefined)
let filterActiveEq: boolean; //Equals (optional) (default to undefined)
let filterActiveIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterBlockchainEq: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //Exact blockchain match (optional) (default to undefined)
let filterBlockchainNotEq: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //Exclude this blockchain (optional) (default to undefined)
let filterBlockchainIn: Array<'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'>; //Blockchain is in this list (optional) (default to undefined)
let filterBlockchainNotIn: Array<'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'>; //Blockchain is not in this list (optional) (default to undefined)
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
let search: string; //Case-insensitive search over address ID, on-chain address, name, and description. (optional) (default to undefined)

const { status, data } = await apiInstance.counterpartyServiceListGlobalAddresses(
    pageSize,
    pageToken,
    address,
    paginationPageSize,
    paginationPageToken,
    paginationOrderBy,
    paginationOrder,
    filterAddressIdEq,
    filterAddressIdNotEq,
    filterAddressIdContains,
    filterAddressIdStartsWith,
    filterAddressIdEndsWith,
    filterAddressIdIn,
    filterAddressIdNotIn,
    filterAddressIdIsNull,
    filterCounterpartyIdEq,
    filterCounterpartyIdNotEq,
    filterCounterpartyIdContains,
    filterCounterpartyIdStartsWith,
    filterCounterpartyIdEndsWith,
    filterCounterpartyIdIn,
    filterCounterpartyIdNotIn,
    filterCounterpartyIdIsNull,
    filterAddressEq,
    filterAddressNotEq,
    filterAddressContains,
    filterAddressStartsWith,
    filterAddressEndsWith,
    filterAddressIn,
    filterAddressNotIn,
    filterAddressIsNull,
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
    filterStatus,
    filterActiveEq,
    filterActiveIsNull,
    filterBlockchainEq,
    filterBlockchainNotEq,
    filterBlockchainIn,
    filterBlockchainNotIn,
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
| **address** | [**string**] | The on-chain address to search for | (optional) defaults to undefined|
| **paginationPageSize** | [**number**] | Number of results per page (default 50, max 1000) | (optional) defaults to undefined|
| **paginationPageToken** | [**string**] | Token for pagination from previous response | (optional) defaults to undefined|
| **paginationOrderBy** | [**string**] | Field to order results by | (optional) defaults to undefined|
| **paginationOrder** | [**&#39;SORT_ORDER_ASC&#39; | &#39;SORT_ORDER_DESC&#39;**]**Array<&#39;SORT_ORDER_ASC&#39; &#124; &#39;SORT_ORDER_DESC&#39;>** | Sort order (ASC or DESC) | (optional) defaults to undefined|
| **filterAddressIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterAddressIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterAddressIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterAddressIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterAddressIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterAddressIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterAddressIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterAddressIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterCounterpartyIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterCounterpartyIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterCounterpartyIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterCounterpartyIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterCounterpartyIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterCounterpartyIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterCounterpartyIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterCounterpartyIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterAddressEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterAddressNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterAddressContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterAddressStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterAddressEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterAddressIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterAddressNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterAddressIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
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
| **filterStatus** | [**&#39;CREATED&#39; | &#39;ENABLED&#39; | &#39;REJECTED&#39; | &#39;DELETED&#39; | &#39;ERROR&#39; | &#39;COMPLIANCE_PENDING&#39; | &#39;COMPLIANCE_COMPLETE&#39; | &#39;CREATION_APPROVAL_PENDING&#39; | &#39;CREATION_APPROVAL_COMPLETE&#39; | &#39;DELETION_APPROVAL_PENDING&#39; | &#39;DELETION_APPROVAL_COMPLETE&#39;**]**Array<&#39;CREATED&#39; &#124; &#39;ENABLED&#39; &#124; &#39;REJECTED&#39; &#124; &#39;DELETED&#39; &#124; &#39;ERROR&#39; &#124; &#39;COMPLIANCE_PENDING&#39; &#124; &#39;COMPLIANCE_COMPLETE&#39; &#124; &#39;CREATION_APPROVAL_PENDING&#39; &#124; &#39;CREATION_APPROVAL_COMPLETE&#39; &#124; &#39;DELETION_APPROVAL_PENDING&#39; &#124; &#39;DELETION_APPROVAL_COMPLETE&#39;>** | Filter by address status | (optional) defaults to undefined|
| **filterActiveEq** | [**boolean**] | Equals | (optional) defaults to undefined|
| **filterActiveIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterBlockchainEq** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Exact blockchain match | (optional) defaults to undefined|
| **filterBlockchainNotEq** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Exclude this blockchain | (optional) defaults to undefined|
| **filterBlockchainIn** | **Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Blockchain is in this list | (optional) defaults to undefined|
| **filterBlockchainNotIn** | **Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Blockchain is not in this list | (optional) defaults to undefined|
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
| **search** | [**string**] | Case-insensitive search over address ID, on-chain address, name, and description. | (optional) defaults to undefined|


### Return type

**V2ListGlobalAddressesResponse**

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

# **counterpartyServiceListGlobalAddresses2**
> V2ListGlobalAddressesResponse counterpartyServiceListGlobalAddresses2(v2ListGlobalAddressesRequest)

List all addresses within the organization

### Example

```typescript
import {
    AddressesApi,
    Configuration,
    V2ListGlobalAddressesRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AddressesApi(configuration);

let v2ListGlobalAddressesRequest: V2ListGlobalAddressesRequest; //

const { status, data } = await apiInstance.counterpartyServiceListGlobalAddresses2(
    v2ListGlobalAddressesRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2ListGlobalAddressesRequest** | **V2ListGlobalAddressesRequest**|  | |


### Return type

**V2ListGlobalAddressesResponse**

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

