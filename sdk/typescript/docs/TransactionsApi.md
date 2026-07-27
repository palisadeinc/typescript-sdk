# TransactionsApi

All URIs are relative to *https://api.sandbox.palisade.co*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**transactionsServiceEstimateTransferFee**](#transactionsserviceestimatetransferfee) | **POST** /v2/transactions/transfer/estimate-fee | Estimate the fee for a transfer transaction|
|[**transactionsServiceFreezeTransaction**](#transactionsservicefreezetransaction) | **PUT** /v2/vaults/{vaultId}/wallets/{walletId}/transactions/{transactionId}/freeze | Freeze a transaction|
|[**transactionsServiceGetTransaction**](#transactionsservicegettransaction) | **GET** /v2/vaults/{vaultId}/wallets/{walletId}/transactions/{transactionId} | Get a transaction|
|[**transactionsServiceListTransactions**](#transactionsservicelisttransactions) | **GET** /v2/transactions | List transactions|
|[**transactionsServiceListTransactions2**](#transactionsservicelisttransactions2) | **POST** /v2/transactions:list | List transactions|
|[**transactionsServiceListWalletTransactions**](#transactionsservicelistwallettransactions) | **GET** /v2/vaults/{vaultId}/wallets/{walletId}/transactions | List wallet transactions|
|[**transactionsServiceListWalletTransactions2**](#transactionsservicelistwallettransactions2) | **POST** /v2/vaults/{vaultId}/wallets/{walletId}/transactions:list | List wallet transactions|
|[**transactionsServiceRawTransaction**](#transactionsservicerawtransaction) | **POST** /v2/vaults/{vaultId}/wallets/{walletId}/transactions/raw | Create a new raw transaction|
|[**transactionsServiceSignPlaintext**](#transactionsservicesignplaintext) | **POST** /v2/vaults/{vaultId}/wallets/{walletId}/transactions/sign-plaintext | (BETA) Create a new sign plaintext transaction|
|[**transactionsServiceTransferTransaction**](#transactionsservicetransfertransaction) | **POST** /v2/vaults/{vaultId}/wallets/{walletId}/transactions/transfer | Create a new transfer transaction|
|[**transactionsServiceUnfreezeTransaction**](#transactionsserviceunfreezetransaction) | **PUT** /v2/vaults/{vaultId}/wallets/{walletId}/transactions/{transactionId}/unfreeze | Unfreeze a transaction|

# **transactionsServiceEstimateTransferFee**
> V2FeeEstimate transactionsServiceEstimateTransferFee(v2EstimateTransferFeeRequest)

Estimate the fee for a transfer transaction

### Example

```typescript
import {
    TransactionsApi,
    Configuration,
    V2EstimateTransferFeeRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new TransactionsApi(configuration);

let v2EstimateTransferFeeRequest: V2EstimateTransferFeeRequest; //

const { status, data } = await apiInstance.transactionsServiceEstimateTransferFee(
    v2EstimateTransferFeeRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2EstimateTransferFeeRequest** | **V2EstimateTransferFeeRequest**|  | |


### Return type

**V2FeeEstimate**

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

# **transactionsServiceFreezeTransaction**
> Transactionsv2Transaction transactionsServiceFreezeTransaction()

Freeze a transaction by ID

### Example

```typescript
import {
    TransactionsApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new TransactionsApi(configuration);

let vaultId: string; //The vault ID (default to undefined)
let walletId: string; //The wallet ID (default to undefined)
let transactionId: string; //The transaction ID (default to undefined)
let reason: string; //Reason for freezing the transaction (default to undefined)

const { status, data } = await apiInstance.transactionsServiceFreezeTransaction(
    vaultId,
    walletId,
    transactionId,
    reason
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **vaultId** | [**string**] | The vault ID | defaults to undefined|
| **walletId** | [**string**] | The wallet ID | defaults to undefined|
| **transactionId** | [**string**] | The transaction ID | defaults to undefined|
| **reason** | [**string**] | Reason for freezing the transaction | defaults to undefined|


### Return type

**Transactionsv2Transaction**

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

# **transactionsServiceGetTransaction**
> Transactionsv2Transaction transactionsServiceGetTransaction()

Get a transaction by ID

### Example

```typescript
import {
    TransactionsApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new TransactionsApi(configuration);

let vaultId: string; //The vault ID (default to undefined)
let walletId: string; //The wallet ID (default to undefined)
let transactionId: string; //The transaction ID (default to undefined)

const { status, data } = await apiInstance.transactionsServiceGetTransaction(
    vaultId,
    walletId,
    transactionId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **vaultId** | [**string**] | The vault ID | defaults to undefined|
| **walletId** | [**string**] | The wallet ID | defaults to undefined|
| **transactionId** | [**string**] | The transaction ID | defaults to undefined|


### Return type

**Transactionsv2Transaction**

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

# **transactionsServiceListTransactions**
> V2ListTransactionsResponse transactionsServiceListTransactions()

List organization transactions with optional filtering, search, sorting, and pagination. Supports both GET (bookmarkable, simple queries) and POST :list (complex filter objects as a JSON body).

### Example

```typescript
import {
    TransactionsApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new TransactionsApi(configuration);

let filterStatusEq: 'REQUESTED' | 'POLICY_CHECK_PENDING' | 'POLICY_CHECK_PASSED' | 'APPROVAL_CHECK_PENDING' | 'APPROVAL_CHECK_PASSED' | 'COMPILATION_PENDING' | 'COMPILED' | 'SIGNATURE_PENDING' | 'SIGNED' | 'PUBLISH_PENDING' | 'PUBLISHED' | 'CONFIRMATION_PENDING' | 'CONFIRMED' | 'REJECTED' | 'FAILED'; //Exact transaction status match (optional) (default to undefined)
let filterStatusNotEq: 'REQUESTED' | 'POLICY_CHECK_PENDING' | 'POLICY_CHECK_PASSED' | 'APPROVAL_CHECK_PENDING' | 'APPROVAL_CHECK_PASSED' | 'COMPILATION_PENDING' | 'COMPILED' | 'SIGNATURE_PENDING' | 'SIGNED' | 'PUBLISH_PENDING' | 'PUBLISHED' | 'CONFIRMATION_PENDING' | 'CONFIRMED' | 'REJECTED' | 'FAILED'; //Exclude this transaction status (optional) (default to undefined)
let filterStatusIn: Array<'REQUESTED' | 'POLICY_CHECK_PENDING' | 'POLICY_CHECK_PASSED' | 'APPROVAL_CHECK_PENDING' | 'APPROVAL_CHECK_PASSED' | 'COMPILATION_PENDING' | 'COMPILED' | 'SIGNATURE_PENDING' | 'SIGNED' | 'PUBLISH_PENDING' | 'PUBLISHED' | 'CONFIRMATION_PENDING' | 'CONFIRMED' | 'REJECTED' | 'FAILED'>; //Transaction status is in this list (optional) (default to undefined)
let filterStatusNotIn: Array<'REQUESTED' | 'POLICY_CHECK_PENDING' | 'POLICY_CHECK_PASSED' | 'APPROVAL_CHECK_PENDING' | 'APPROVAL_CHECK_PASSED' | 'COMPILATION_PENDING' | 'COMPILED' | 'SIGNATURE_PENDING' | 'SIGNED' | 'PUBLISH_PENDING' | 'PUBLISHED' | 'CONFIRMATION_PENDING' | 'CONFIRMED' | 'REJECTED' | 'FAILED'>; //Transaction status is not in this list (optional) (default to undefined)
let filterBlockchainEq: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //Exact blockchain match (optional) (default to undefined)
let filterBlockchainNotEq: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //Exclude this blockchain (optional) (default to undefined)
let filterBlockchainIn: Array<'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'>; //Blockchain is in this list (optional) (default to undefined)
let filterBlockchainNotIn: Array<'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'>; //Blockchain is not in this list (optional) (default to undefined)
let filterAssetSymbolEq: string; //Exact match (optional) (default to undefined)
let filterAssetSymbolNotEq: string; //Not equal to (optional) (default to undefined)
let filterAssetSymbolContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterAssetSymbolStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterAssetSymbolEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterAssetSymbolIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterAssetSymbolNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterAssetSymbolIsNull: boolean; //Check if field is null (optional) (default to undefined)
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
let filterQtyEq: string; //Equals (optional) (default to undefined)
let filterQtyNotEq: string; //Not equal to (optional) (default to undefined)
let filterQtyIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterQtyNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterQtyIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterQtyGt: string; //Greater than (optional) (default to undefined)
let filterQtyGte: string; //Greater than or equal to (optional) (default to undefined)
let filterQtyLt: string; //Less than (optional) (default to undefined)
let filterQtyLte: string; //Less than or equal to (optional) (default to undefined)
let filterOriginAddressEq: string; //Exact match (optional) (default to undefined)
let filterOriginAddressNotEq: string; //Not equal to (optional) (default to undefined)
let filterOriginAddressContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterOriginAddressStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterOriginAddressEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterOriginAddressIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterOriginAddressNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterOriginAddressIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterDestinationAddressEq: string; //Exact match (optional) (default to undefined)
let filterDestinationAddressNotEq: string; //Not equal to (optional) (default to undefined)
let filterDestinationAddressContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterDestinationAddressStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterDestinationAddressEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterDestinationAddressIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterDestinationAddressNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterDestinationAddressIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterTransactionIdEq: string; //Exact match (optional) (default to undefined)
let filterTransactionIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterTransactionIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterTransactionIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterTransactionIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterTransactionIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterTransactionIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterTransactionIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterTransactionHashEq: string; //Exact match (optional) (default to undefined)
let filterTransactionHashNotEq: string; //Not equal to (optional) (default to undefined)
let filterTransactionHashContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterTransactionHashStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterTransactionHashEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterTransactionHashIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterTransactionHashNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterTransactionHashIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterExternalIdEq: string; //Exact match (optional) (default to undefined)
let filterExternalIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterExternalIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterExternalIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterExternalIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterExternalIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterExternalIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterExternalIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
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
let filterCorrelationIdEq: string; //Exact match (optional) (default to undefined)
let filterCorrelationIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterCorrelationIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterCorrelationIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterCorrelationIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterCorrelationIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterCorrelationIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterCorrelationIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterTypeEq: 'DEPOSIT' | 'WITHDRAWAL' | 'WEB3_RAW' | 'WEB3_SIGN' | 'PASSKEY_RAW' | 'PASSKEY_SIGN' | 'PALISADE_TRANSFER' | 'PALISADE_RAW' | 'PALISADE_MANAGED' | 'PALISADE_SIGN_PLAINTEXT' | 'PALISADE_SWEEP'; //Exact transaction type match (optional) (default to undefined)
let filterTypeNotEq: 'DEPOSIT' | 'WITHDRAWAL' | 'WEB3_RAW' | 'WEB3_SIGN' | 'PASSKEY_RAW' | 'PASSKEY_SIGN' | 'PALISADE_TRANSFER' | 'PALISADE_RAW' | 'PALISADE_MANAGED' | 'PALISADE_SIGN_PLAINTEXT' | 'PALISADE_SWEEP'; //Exclude this transaction type (optional) (default to undefined)
let filterTypeIn: Array<'DEPOSIT' | 'WITHDRAWAL' | 'WEB3_RAW' | 'WEB3_SIGN' | 'PASSKEY_RAW' | 'PASSKEY_SIGN' | 'PALISADE_TRANSFER' | 'PALISADE_RAW' | 'PALISADE_MANAGED' | 'PALISADE_SIGN_PLAINTEXT' | 'PALISADE_SWEEP'>; //Transaction type is in this list (optional) (default to undefined)
let filterTypeNotIn: Array<'DEPOSIT' | 'WITHDRAWAL' | 'WEB3_RAW' | 'WEB3_SIGN' | 'PASSKEY_RAW' | 'PASSKEY_SIGN' | 'PALISADE_TRANSFER' | 'PALISADE_RAW' | 'PALISADE_MANAGED' | 'PALISADE_SIGN_PLAINTEXT' | 'PALISADE_SWEEP'>; //Transaction type is not in this list (optional) (default to undefined)
let paginationPageSize: number; //Number of results per page (default 50, max 1000) (optional) (default to undefined)
let paginationPageToken: string; //Token for pagination from previous response (optional) (default to undefined)
let paginationOrderBy: string; //Field to order results by (optional) (default to undefined)
let paginationOrder: 'SORT_ORDER_ASC' | 'SORT_ORDER_DESC'; //Sort order (ASC or DESC) (optional) (default to undefined)
let search: string; //Case-insensitive free-text search over transaction ID, transaction hash, external ID, correlation ID, asset symbol, origin address, and destination address. (optional) (default to undefined)

const { status, data } = await apiInstance.transactionsServiceListTransactions(
    filterStatusEq,
    filterStatusNotEq,
    filterStatusIn,
    filterStatusNotIn,
    filterBlockchainEq,
    filterBlockchainNotEq,
    filterBlockchainIn,
    filterBlockchainNotIn,
    filterAssetSymbolEq,
    filterAssetSymbolNotEq,
    filterAssetSymbolContains,
    filterAssetSymbolStartsWith,
    filterAssetSymbolEndsWith,
    filterAssetSymbolIn,
    filterAssetSymbolNotIn,
    filterAssetSymbolIsNull,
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
    filterQtyEq,
    filterQtyNotEq,
    filterQtyIn,
    filterQtyNotIn,
    filterQtyIsNull,
    filterQtyGt,
    filterQtyGte,
    filterQtyLt,
    filterQtyLte,
    filterOriginAddressEq,
    filterOriginAddressNotEq,
    filterOriginAddressContains,
    filterOriginAddressStartsWith,
    filterOriginAddressEndsWith,
    filterOriginAddressIn,
    filterOriginAddressNotIn,
    filterOriginAddressIsNull,
    filterDestinationAddressEq,
    filterDestinationAddressNotEq,
    filterDestinationAddressContains,
    filterDestinationAddressStartsWith,
    filterDestinationAddressEndsWith,
    filterDestinationAddressIn,
    filterDestinationAddressNotIn,
    filterDestinationAddressIsNull,
    filterTransactionIdEq,
    filterTransactionIdNotEq,
    filterTransactionIdContains,
    filterTransactionIdStartsWith,
    filterTransactionIdEndsWith,
    filterTransactionIdIn,
    filterTransactionIdNotIn,
    filterTransactionIdIsNull,
    filterTransactionHashEq,
    filterTransactionHashNotEq,
    filterTransactionHashContains,
    filterTransactionHashStartsWith,
    filterTransactionHashEndsWith,
    filterTransactionHashIn,
    filterTransactionHashNotIn,
    filterTransactionHashIsNull,
    filterExternalIdEq,
    filterExternalIdNotEq,
    filterExternalIdContains,
    filterExternalIdStartsWith,
    filterExternalIdEndsWith,
    filterExternalIdIn,
    filterExternalIdNotIn,
    filterExternalIdIsNull,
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
    filterCorrelationIdEq,
    filterCorrelationIdNotEq,
    filterCorrelationIdContains,
    filterCorrelationIdStartsWith,
    filterCorrelationIdEndsWith,
    filterCorrelationIdIn,
    filterCorrelationIdNotIn,
    filterCorrelationIdIsNull,
    filterTypeEq,
    filterTypeNotEq,
    filterTypeIn,
    filterTypeNotIn,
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
| **filterStatusEq** | [**&#39;REQUESTED&#39; | &#39;POLICY_CHECK_PENDING&#39; | &#39;POLICY_CHECK_PASSED&#39; | &#39;APPROVAL_CHECK_PENDING&#39; | &#39;APPROVAL_CHECK_PASSED&#39; | &#39;COMPILATION_PENDING&#39; | &#39;COMPILED&#39; | &#39;SIGNATURE_PENDING&#39; | &#39;SIGNED&#39; | &#39;PUBLISH_PENDING&#39; | &#39;PUBLISHED&#39; | &#39;CONFIRMATION_PENDING&#39; | &#39;CONFIRMED&#39; | &#39;REJECTED&#39; | &#39;FAILED&#39;**]**Array<&#39;REQUESTED&#39; &#124; &#39;POLICY_CHECK_PENDING&#39; &#124; &#39;POLICY_CHECK_PASSED&#39; &#124; &#39;APPROVAL_CHECK_PENDING&#39; &#124; &#39;APPROVAL_CHECK_PASSED&#39; &#124; &#39;COMPILATION_PENDING&#39; &#124; &#39;COMPILED&#39; &#124; &#39;SIGNATURE_PENDING&#39; &#124; &#39;SIGNED&#39; &#124; &#39;PUBLISH_PENDING&#39; &#124; &#39;PUBLISHED&#39; &#124; &#39;CONFIRMATION_PENDING&#39; &#124; &#39;CONFIRMED&#39; &#124; &#39;REJECTED&#39; &#124; &#39;FAILED&#39;>** | Exact transaction status match | (optional) defaults to undefined|
| **filterStatusNotEq** | [**&#39;REQUESTED&#39; | &#39;POLICY_CHECK_PENDING&#39; | &#39;POLICY_CHECK_PASSED&#39; | &#39;APPROVAL_CHECK_PENDING&#39; | &#39;APPROVAL_CHECK_PASSED&#39; | &#39;COMPILATION_PENDING&#39; | &#39;COMPILED&#39; | &#39;SIGNATURE_PENDING&#39; | &#39;SIGNED&#39; | &#39;PUBLISH_PENDING&#39; | &#39;PUBLISHED&#39; | &#39;CONFIRMATION_PENDING&#39; | &#39;CONFIRMED&#39; | &#39;REJECTED&#39; | &#39;FAILED&#39;**]**Array<&#39;REQUESTED&#39; &#124; &#39;POLICY_CHECK_PENDING&#39; &#124; &#39;POLICY_CHECK_PASSED&#39; &#124; &#39;APPROVAL_CHECK_PENDING&#39; &#124; &#39;APPROVAL_CHECK_PASSED&#39; &#124; &#39;COMPILATION_PENDING&#39; &#124; &#39;COMPILED&#39; &#124; &#39;SIGNATURE_PENDING&#39; &#124; &#39;SIGNED&#39; &#124; &#39;PUBLISH_PENDING&#39; &#124; &#39;PUBLISHED&#39; &#124; &#39;CONFIRMATION_PENDING&#39; &#124; &#39;CONFIRMED&#39; &#124; &#39;REJECTED&#39; &#124; &#39;FAILED&#39;>** | Exclude this transaction status | (optional) defaults to undefined|
| **filterStatusIn** | **Array<&#39;REQUESTED&#39; &#124; &#39;POLICY_CHECK_PENDING&#39; &#124; &#39;POLICY_CHECK_PASSED&#39; &#124; &#39;APPROVAL_CHECK_PENDING&#39; &#124; &#39;APPROVAL_CHECK_PASSED&#39; &#124; &#39;COMPILATION_PENDING&#39; &#124; &#39;COMPILED&#39; &#124; &#39;SIGNATURE_PENDING&#39; &#124; &#39;SIGNED&#39; &#124; &#39;PUBLISH_PENDING&#39; &#124; &#39;PUBLISHED&#39; &#124; &#39;CONFIRMATION_PENDING&#39; &#124; &#39;CONFIRMED&#39; &#124; &#39;REJECTED&#39; &#124; &#39;FAILED&#39;>** | Transaction status is in this list | (optional) defaults to undefined|
| **filterStatusNotIn** | **Array<&#39;REQUESTED&#39; &#124; &#39;POLICY_CHECK_PENDING&#39; &#124; &#39;POLICY_CHECK_PASSED&#39; &#124; &#39;APPROVAL_CHECK_PENDING&#39; &#124; &#39;APPROVAL_CHECK_PASSED&#39; &#124; &#39;COMPILATION_PENDING&#39; &#124; &#39;COMPILED&#39; &#124; &#39;SIGNATURE_PENDING&#39; &#124; &#39;SIGNED&#39; &#124; &#39;PUBLISH_PENDING&#39; &#124; &#39;PUBLISHED&#39; &#124; &#39;CONFIRMATION_PENDING&#39; &#124; &#39;CONFIRMED&#39; &#124; &#39;REJECTED&#39; &#124; &#39;FAILED&#39;>** | Transaction status is not in this list | (optional) defaults to undefined|
| **filterBlockchainEq** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Exact blockchain match | (optional) defaults to undefined|
| **filterBlockchainNotEq** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Exclude this blockchain | (optional) defaults to undefined|
| **filterBlockchainIn** | **Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Blockchain is in this list | (optional) defaults to undefined|
| **filterBlockchainNotIn** | **Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Blockchain is not in this list | (optional) defaults to undefined|
| **filterAssetSymbolEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterAssetSymbolNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterAssetSymbolContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterAssetSymbolStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterAssetSymbolEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterAssetSymbolIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterAssetSymbolNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterAssetSymbolIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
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
| **filterQtyEq** | [**string**] | Equals | (optional) defaults to undefined|
| **filterQtyNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterQtyIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterQtyNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterQtyIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterQtyGt** | [**string**] | Greater than | (optional) defaults to undefined|
| **filterQtyGte** | [**string**] | Greater than or equal to | (optional) defaults to undefined|
| **filterQtyLt** | [**string**] | Less than | (optional) defaults to undefined|
| **filterQtyLte** | [**string**] | Less than or equal to | (optional) defaults to undefined|
| **filterOriginAddressEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterOriginAddressNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterOriginAddressContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterOriginAddressStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterOriginAddressEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterOriginAddressIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterOriginAddressNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterOriginAddressIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterDestinationAddressEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterDestinationAddressNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterDestinationAddressContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterDestinationAddressStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterDestinationAddressEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterDestinationAddressIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterDestinationAddressNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterDestinationAddressIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterTransactionIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterTransactionIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterTransactionIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterTransactionIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterTransactionIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterTransactionIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterTransactionIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterTransactionIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterTransactionHashEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterTransactionHashNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterTransactionHashContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterTransactionHashStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterTransactionHashEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterTransactionHashIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterTransactionHashNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterTransactionHashIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterExternalIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterExternalIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterExternalIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterExternalIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterExternalIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterExternalIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterExternalIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterExternalIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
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
| **filterCorrelationIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterCorrelationIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterCorrelationIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterCorrelationIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterCorrelationIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterCorrelationIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterCorrelationIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterCorrelationIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterTypeEq** | [**&#39;DEPOSIT&#39; | &#39;WITHDRAWAL&#39; | &#39;WEB3_RAW&#39; | &#39;WEB3_SIGN&#39; | &#39;PASSKEY_RAW&#39; | &#39;PASSKEY_SIGN&#39; | &#39;PALISADE_TRANSFER&#39; | &#39;PALISADE_RAW&#39; | &#39;PALISADE_MANAGED&#39; | &#39;PALISADE_SIGN_PLAINTEXT&#39; | &#39;PALISADE_SWEEP&#39;**]**Array<&#39;DEPOSIT&#39; &#124; &#39;WITHDRAWAL&#39; &#124; &#39;WEB3_RAW&#39; &#124; &#39;WEB3_SIGN&#39; &#124; &#39;PASSKEY_RAW&#39; &#124; &#39;PASSKEY_SIGN&#39; &#124; &#39;PALISADE_TRANSFER&#39; &#124; &#39;PALISADE_RAW&#39; &#124; &#39;PALISADE_MANAGED&#39; &#124; &#39;PALISADE_SIGN_PLAINTEXT&#39; &#124; &#39;PALISADE_SWEEP&#39;>** | Exact transaction type match | (optional) defaults to undefined|
| **filterTypeNotEq** | [**&#39;DEPOSIT&#39; | &#39;WITHDRAWAL&#39; | &#39;WEB3_RAW&#39; | &#39;WEB3_SIGN&#39; | &#39;PASSKEY_RAW&#39; | &#39;PASSKEY_SIGN&#39; | &#39;PALISADE_TRANSFER&#39; | &#39;PALISADE_RAW&#39; | &#39;PALISADE_MANAGED&#39; | &#39;PALISADE_SIGN_PLAINTEXT&#39; | &#39;PALISADE_SWEEP&#39;**]**Array<&#39;DEPOSIT&#39; &#124; &#39;WITHDRAWAL&#39; &#124; &#39;WEB3_RAW&#39; &#124; &#39;WEB3_SIGN&#39; &#124; &#39;PASSKEY_RAW&#39; &#124; &#39;PASSKEY_SIGN&#39; &#124; &#39;PALISADE_TRANSFER&#39; &#124; &#39;PALISADE_RAW&#39; &#124; &#39;PALISADE_MANAGED&#39; &#124; &#39;PALISADE_SIGN_PLAINTEXT&#39; &#124; &#39;PALISADE_SWEEP&#39;>** | Exclude this transaction type | (optional) defaults to undefined|
| **filterTypeIn** | **Array<&#39;DEPOSIT&#39; &#124; &#39;WITHDRAWAL&#39; &#124; &#39;WEB3_RAW&#39; &#124; &#39;WEB3_SIGN&#39; &#124; &#39;PASSKEY_RAW&#39; &#124; &#39;PASSKEY_SIGN&#39; &#124; &#39;PALISADE_TRANSFER&#39; &#124; &#39;PALISADE_RAW&#39; &#124; &#39;PALISADE_MANAGED&#39; &#124; &#39;PALISADE_SIGN_PLAINTEXT&#39; &#124; &#39;PALISADE_SWEEP&#39;>** | Transaction type is in this list | (optional) defaults to undefined|
| **filterTypeNotIn** | **Array<&#39;DEPOSIT&#39; &#124; &#39;WITHDRAWAL&#39; &#124; &#39;WEB3_RAW&#39; &#124; &#39;WEB3_SIGN&#39; &#124; &#39;PASSKEY_RAW&#39; &#124; &#39;PASSKEY_SIGN&#39; &#124; &#39;PALISADE_TRANSFER&#39; &#124; &#39;PALISADE_RAW&#39; &#124; &#39;PALISADE_MANAGED&#39; &#124; &#39;PALISADE_SIGN_PLAINTEXT&#39; &#124; &#39;PALISADE_SWEEP&#39;>** | Transaction type is not in this list | (optional) defaults to undefined|
| **paginationPageSize** | [**number**] | Number of results per page (default 50, max 1000) | (optional) defaults to undefined|
| **paginationPageToken** | [**string**] | Token for pagination from previous response | (optional) defaults to undefined|
| **paginationOrderBy** | [**string**] | Field to order results by | (optional) defaults to undefined|
| **paginationOrder** | [**&#39;SORT_ORDER_ASC&#39; | &#39;SORT_ORDER_DESC&#39;**]**Array<&#39;SORT_ORDER_ASC&#39; &#124; &#39;SORT_ORDER_DESC&#39;>** | Sort order (ASC or DESC) | (optional) defaults to undefined|
| **search** | [**string**] | Case-insensitive free-text search over transaction ID, transaction hash, external ID, correlation ID, asset symbol, origin address, and destination address. | (optional) defaults to undefined|


### Return type

**V2ListTransactionsResponse**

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

# **transactionsServiceListTransactions2**
> V2ListTransactionsResponse transactionsServiceListTransactions2(v2ListTransactionsRequest)

List organization transactions with optional filtering, search, sorting, and pagination. Supports both GET (bookmarkable, simple queries) and POST :list (complex filter objects as a JSON body).

### Example

```typescript
import {
    TransactionsApi,
    Configuration,
    V2ListTransactionsRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new TransactionsApi(configuration);

let v2ListTransactionsRequest: V2ListTransactionsRequest; //

const { status, data } = await apiInstance.transactionsServiceListTransactions2(
    v2ListTransactionsRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **v2ListTransactionsRequest** | **V2ListTransactionsRequest**|  | |


### Return type

**V2ListTransactionsResponse**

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

# **transactionsServiceListWalletTransactions**
> V2ListWalletTransactionsResponse transactionsServiceListWalletTransactions()

List wallet transactions with optional filtering, sorting, and pagination. Supports both GET (bookmarkable, simple queries) and POST :list (complex filter objects as a JSON body).

### Example

```typescript
import {
    TransactionsApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new TransactionsApi(configuration);

let vaultId: string; //The vault ID (default to undefined)
let walletId: string; //The wallet ID (default to undefined)
let pageSize: number; //DEPRECATED: use pagination.page_size instead. The number of results to return per page (default 50, max 1000). (optional) (default to undefined)
let pageToken: string; //DEPRECATED: use pagination.page_token instead. The token to retrieve the next page of results. (optional) (default to undefined)
let correlationId: string; //DEPRECATED: use filter.correlation_id instead. Correlation ID for this request, used to correlate multiple actions. (optional) (default to undefined)
let filterStatusEq: 'REQUESTED' | 'POLICY_CHECK_PENDING' | 'POLICY_CHECK_PASSED' | 'APPROVAL_CHECK_PENDING' | 'APPROVAL_CHECK_PASSED' | 'COMPILATION_PENDING' | 'COMPILED' | 'SIGNATURE_PENDING' | 'SIGNED' | 'PUBLISH_PENDING' | 'PUBLISHED' | 'CONFIRMATION_PENDING' | 'CONFIRMED' | 'REJECTED' | 'FAILED'; //Exact transaction status match (optional) (default to undefined)
let filterStatusNotEq: 'REQUESTED' | 'POLICY_CHECK_PENDING' | 'POLICY_CHECK_PASSED' | 'APPROVAL_CHECK_PENDING' | 'APPROVAL_CHECK_PASSED' | 'COMPILATION_PENDING' | 'COMPILED' | 'SIGNATURE_PENDING' | 'SIGNED' | 'PUBLISH_PENDING' | 'PUBLISHED' | 'CONFIRMATION_PENDING' | 'CONFIRMED' | 'REJECTED' | 'FAILED'; //Exclude this transaction status (optional) (default to undefined)
let filterStatusIn: Array<'REQUESTED' | 'POLICY_CHECK_PENDING' | 'POLICY_CHECK_PASSED' | 'APPROVAL_CHECK_PENDING' | 'APPROVAL_CHECK_PASSED' | 'COMPILATION_PENDING' | 'COMPILED' | 'SIGNATURE_PENDING' | 'SIGNED' | 'PUBLISH_PENDING' | 'PUBLISHED' | 'CONFIRMATION_PENDING' | 'CONFIRMED' | 'REJECTED' | 'FAILED'>; //Transaction status is in this list (optional) (default to undefined)
let filterStatusNotIn: Array<'REQUESTED' | 'POLICY_CHECK_PENDING' | 'POLICY_CHECK_PASSED' | 'APPROVAL_CHECK_PENDING' | 'APPROVAL_CHECK_PASSED' | 'COMPILATION_PENDING' | 'COMPILED' | 'SIGNATURE_PENDING' | 'SIGNED' | 'PUBLISH_PENDING' | 'PUBLISHED' | 'CONFIRMATION_PENDING' | 'CONFIRMED' | 'REJECTED' | 'FAILED'>; //Transaction status is not in this list (optional) (default to undefined)
let filterBlockchainEq: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //Exact blockchain match (optional) (default to undefined)
let filterBlockchainNotEq: 'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'; //Exclude this blockchain (optional) (default to undefined)
let filterBlockchainIn: Array<'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'>; //Blockchain is in this list (optional) (default to undefined)
let filterBlockchainNotIn: Array<'AVALANCHE' | 'ETHEREUM' | 'XRP_LEDGER' | 'POLYGON' | 'BNBCHAIN' | 'BASE' | 'HEDERA' | 'ARBITRUM' | 'ONE_MONEY' | 'SOLANA' | 'TRON' | 'BITCOIN'>; //Blockchain is not in this list (optional) (default to undefined)
let filterAssetSymbolEq: string; //Exact match (optional) (default to undefined)
let filterAssetSymbolNotEq: string; //Not equal to (optional) (default to undefined)
let filterAssetSymbolContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterAssetSymbolStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterAssetSymbolEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterAssetSymbolIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterAssetSymbolNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterAssetSymbolIsNull: boolean; //Check if field is null (optional) (default to undefined)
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
let filterQtyEq: string; //Equals (optional) (default to undefined)
let filterQtyNotEq: string; //Not equal to (optional) (default to undefined)
let filterQtyIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterQtyNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterQtyIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterQtyGt: string; //Greater than (optional) (default to undefined)
let filterQtyGte: string; //Greater than or equal to (optional) (default to undefined)
let filterQtyLt: string; //Less than (optional) (default to undefined)
let filterQtyLte: string; //Less than or equal to (optional) (default to undefined)
let filterOriginAddressEq: string; //Exact match (optional) (default to undefined)
let filterOriginAddressNotEq: string; //Not equal to (optional) (default to undefined)
let filterOriginAddressContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterOriginAddressStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterOriginAddressEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterOriginAddressIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterOriginAddressNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterOriginAddressIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterDestinationAddressEq: string; //Exact match (optional) (default to undefined)
let filterDestinationAddressNotEq: string; //Not equal to (optional) (default to undefined)
let filterDestinationAddressContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterDestinationAddressStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterDestinationAddressEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterDestinationAddressIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterDestinationAddressNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterDestinationAddressIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterTransactionIdEq: string; //Exact match (optional) (default to undefined)
let filterTransactionIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterTransactionIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterTransactionIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterTransactionIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterTransactionIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterTransactionIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterTransactionIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterTransactionHashEq: string; //Exact match (optional) (default to undefined)
let filterTransactionHashNotEq: string; //Not equal to (optional) (default to undefined)
let filterTransactionHashContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterTransactionHashStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterTransactionHashEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterTransactionHashIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterTransactionHashNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterTransactionHashIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterExternalIdEq: string; //Exact match (optional) (default to undefined)
let filterExternalIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterExternalIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterExternalIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterExternalIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterExternalIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterExternalIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterExternalIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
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
let filterCorrelationIdEq: string; //Exact match (optional) (default to undefined)
let filterCorrelationIdNotEq: string; //Not equal to (optional) (default to undefined)
let filterCorrelationIdContains: string; //Contains substring (case-insensitive) (optional) (default to undefined)
let filterCorrelationIdStartsWith: string; //Starts with prefix (case-insensitive) (optional) (default to undefined)
let filterCorrelationIdEndsWith: string; //Ends with suffix (case-insensitive) (optional) (default to undefined)
let filterCorrelationIdIn: Array<string>; //Value is in the list (optional) (default to undefined)
let filterCorrelationIdNotIn: Array<string>; //Value is not in the list (optional) (default to undefined)
let filterCorrelationIdIsNull: boolean; //Check if field is null (optional) (default to undefined)
let filterTypeEq: 'DEPOSIT' | 'WITHDRAWAL' | 'WEB3_RAW' | 'WEB3_SIGN' | 'PASSKEY_RAW' | 'PASSKEY_SIGN' | 'PALISADE_TRANSFER' | 'PALISADE_RAW' | 'PALISADE_MANAGED' | 'PALISADE_SIGN_PLAINTEXT' | 'PALISADE_SWEEP'; //Exact transaction type match (optional) (default to undefined)
let filterTypeNotEq: 'DEPOSIT' | 'WITHDRAWAL' | 'WEB3_RAW' | 'WEB3_SIGN' | 'PASSKEY_RAW' | 'PASSKEY_SIGN' | 'PALISADE_TRANSFER' | 'PALISADE_RAW' | 'PALISADE_MANAGED' | 'PALISADE_SIGN_PLAINTEXT' | 'PALISADE_SWEEP'; //Exclude this transaction type (optional) (default to undefined)
let filterTypeIn: Array<'DEPOSIT' | 'WITHDRAWAL' | 'WEB3_RAW' | 'WEB3_SIGN' | 'PASSKEY_RAW' | 'PASSKEY_SIGN' | 'PALISADE_TRANSFER' | 'PALISADE_RAW' | 'PALISADE_MANAGED' | 'PALISADE_SIGN_PLAINTEXT' | 'PALISADE_SWEEP'>; //Transaction type is in this list (optional) (default to undefined)
let filterTypeNotIn: Array<'DEPOSIT' | 'WITHDRAWAL' | 'WEB3_RAW' | 'WEB3_SIGN' | 'PASSKEY_RAW' | 'PASSKEY_SIGN' | 'PALISADE_TRANSFER' | 'PALISADE_RAW' | 'PALISADE_MANAGED' | 'PALISADE_SIGN_PLAINTEXT' | 'PALISADE_SWEEP'>; //Transaction type is not in this list (optional) (default to undefined)
let paginationPageSize: number; //Number of results per page (default 50, max 1000) (optional) (default to undefined)
let paginationPageToken: string; //Token for pagination from previous response (optional) (default to undefined)
let paginationOrderBy: string; //Field to order results by (optional) (default to undefined)
let paginationOrder: 'SORT_ORDER_ASC' | 'SORT_ORDER_DESC'; //Sort order (ASC or DESC) (optional) (default to undefined)
let search: string; //Case-insensitive free-text search over transaction ID, transaction hash, external ID, correlation ID, asset symbol, origin address, and destination address. (optional) (default to undefined)

const { status, data } = await apiInstance.transactionsServiceListWalletTransactions(
    vaultId,
    walletId,
    pageSize,
    pageToken,
    correlationId,
    filterStatusEq,
    filterStatusNotEq,
    filterStatusIn,
    filterStatusNotIn,
    filterBlockchainEq,
    filterBlockchainNotEq,
    filterBlockchainIn,
    filterBlockchainNotIn,
    filterAssetSymbolEq,
    filterAssetSymbolNotEq,
    filterAssetSymbolContains,
    filterAssetSymbolStartsWith,
    filterAssetSymbolEndsWith,
    filterAssetSymbolIn,
    filterAssetSymbolNotIn,
    filterAssetSymbolIsNull,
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
    filterQtyEq,
    filterQtyNotEq,
    filterQtyIn,
    filterQtyNotIn,
    filterQtyIsNull,
    filterQtyGt,
    filterQtyGte,
    filterQtyLt,
    filterQtyLte,
    filterOriginAddressEq,
    filterOriginAddressNotEq,
    filterOriginAddressContains,
    filterOriginAddressStartsWith,
    filterOriginAddressEndsWith,
    filterOriginAddressIn,
    filterOriginAddressNotIn,
    filterOriginAddressIsNull,
    filterDestinationAddressEq,
    filterDestinationAddressNotEq,
    filterDestinationAddressContains,
    filterDestinationAddressStartsWith,
    filterDestinationAddressEndsWith,
    filterDestinationAddressIn,
    filterDestinationAddressNotIn,
    filterDestinationAddressIsNull,
    filterTransactionIdEq,
    filterTransactionIdNotEq,
    filterTransactionIdContains,
    filterTransactionIdStartsWith,
    filterTransactionIdEndsWith,
    filterTransactionIdIn,
    filterTransactionIdNotIn,
    filterTransactionIdIsNull,
    filterTransactionHashEq,
    filterTransactionHashNotEq,
    filterTransactionHashContains,
    filterTransactionHashStartsWith,
    filterTransactionHashEndsWith,
    filterTransactionHashIn,
    filterTransactionHashNotIn,
    filterTransactionHashIsNull,
    filterExternalIdEq,
    filterExternalIdNotEq,
    filterExternalIdContains,
    filterExternalIdStartsWith,
    filterExternalIdEndsWith,
    filterExternalIdIn,
    filterExternalIdNotIn,
    filterExternalIdIsNull,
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
    filterCorrelationIdEq,
    filterCorrelationIdNotEq,
    filterCorrelationIdContains,
    filterCorrelationIdStartsWith,
    filterCorrelationIdEndsWith,
    filterCorrelationIdIn,
    filterCorrelationIdNotIn,
    filterCorrelationIdIsNull,
    filterTypeEq,
    filterTypeNotEq,
    filterTypeIn,
    filterTypeNotIn,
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
| **vaultId** | [**string**] | The vault ID | defaults to undefined|
| **walletId** | [**string**] | The wallet ID | defaults to undefined|
| **pageSize** | [**number**] | DEPRECATED: use pagination.page_size instead. The number of results to return per page (default 50, max 1000). | (optional) defaults to undefined|
| **pageToken** | [**string**] | DEPRECATED: use pagination.page_token instead. The token to retrieve the next page of results. | (optional) defaults to undefined|
| **correlationId** | [**string**] | DEPRECATED: use filter.correlation_id instead. Correlation ID for this request, used to correlate multiple actions. | (optional) defaults to undefined|
| **filterStatusEq** | [**&#39;REQUESTED&#39; | &#39;POLICY_CHECK_PENDING&#39; | &#39;POLICY_CHECK_PASSED&#39; | &#39;APPROVAL_CHECK_PENDING&#39; | &#39;APPROVAL_CHECK_PASSED&#39; | &#39;COMPILATION_PENDING&#39; | &#39;COMPILED&#39; | &#39;SIGNATURE_PENDING&#39; | &#39;SIGNED&#39; | &#39;PUBLISH_PENDING&#39; | &#39;PUBLISHED&#39; | &#39;CONFIRMATION_PENDING&#39; | &#39;CONFIRMED&#39; | &#39;REJECTED&#39; | &#39;FAILED&#39;**]**Array<&#39;REQUESTED&#39; &#124; &#39;POLICY_CHECK_PENDING&#39; &#124; &#39;POLICY_CHECK_PASSED&#39; &#124; &#39;APPROVAL_CHECK_PENDING&#39; &#124; &#39;APPROVAL_CHECK_PASSED&#39; &#124; &#39;COMPILATION_PENDING&#39; &#124; &#39;COMPILED&#39; &#124; &#39;SIGNATURE_PENDING&#39; &#124; &#39;SIGNED&#39; &#124; &#39;PUBLISH_PENDING&#39; &#124; &#39;PUBLISHED&#39; &#124; &#39;CONFIRMATION_PENDING&#39; &#124; &#39;CONFIRMED&#39; &#124; &#39;REJECTED&#39; &#124; &#39;FAILED&#39;>** | Exact transaction status match | (optional) defaults to undefined|
| **filterStatusNotEq** | [**&#39;REQUESTED&#39; | &#39;POLICY_CHECK_PENDING&#39; | &#39;POLICY_CHECK_PASSED&#39; | &#39;APPROVAL_CHECK_PENDING&#39; | &#39;APPROVAL_CHECK_PASSED&#39; | &#39;COMPILATION_PENDING&#39; | &#39;COMPILED&#39; | &#39;SIGNATURE_PENDING&#39; | &#39;SIGNED&#39; | &#39;PUBLISH_PENDING&#39; | &#39;PUBLISHED&#39; | &#39;CONFIRMATION_PENDING&#39; | &#39;CONFIRMED&#39; | &#39;REJECTED&#39; | &#39;FAILED&#39;**]**Array<&#39;REQUESTED&#39; &#124; &#39;POLICY_CHECK_PENDING&#39; &#124; &#39;POLICY_CHECK_PASSED&#39; &#124; &#39;APPROVAL_CHECK_PENDING&#39; &#124; &#39;APPROVAL_CHECK_PASSED&#39; &#124; &#39;COMPILATION_PENDING&#39; &#124; &#39;COMPILED&#39; &#124; &#39;SIGNATURE_PENDING&#39; &#124; &#39;SIGNED&#39; &#124; &#39;PUBLISH_PENDING&#39; &#124; &#39;PUBLISHED&#39; &#124; &#39;CONFIRMATION_PENDING&#39; &#124; &#39;CONFIRMED&#39; &#124; &#39;REJECTED&#39; &#124; &#39;FAILED&#39;>** | Exclude this transaction status | (optional) defaults to undefined|
| **filterStatusIn** | **Array<&#39;REQUESTED&#39; &#124; &#39;POLICY_CHECK_PENDING&#39; &#124; &#39;POLICY_CHECK_PASSED&#39; &#124; &#39;APPROVAL_CHECK_PENDING&#39; &#124; &#39;APPROVAL_CHECK_PASSED&#39; &#124; &#39;COMPILATION_PENDING&#39; &#124; &#39;COMPILED&#39; &#124; &#39;SIGNATURE_PENDING&#39; &#124; &#39;SIGNED&#39; &#124; &#39;PUBLISH_PENDING&#39; &#124; &#39;PUBLISHED&#39; &#124; &#39;CONFIRMATION_PENDING&#39; &#124; &#39;CONFIRMED&#39; &#124; &#39;REJECTED&#39; &#124; &#39;FAILED&#39;>** | Transaction status is in this list | (optional) defaults to undefined|
| **filterStatusNotIn** | **Array<&#39;REQUESTED&#39; &#124; &#39;POLICY_CHECK_PENDING&#39; &#124; &#39;POLICY_CHECK_PASSED&#39; &#124; &#39;APPROVAL_CHECK_PENDING&#39; &#124; &#39;APPROVAL_CHECK_PASSED&#39; &#124; &#39;COMPILATION_PENDING&#39; &#124; &#39;COMPILED&#39; &#124; &#39;SIGNATURE_PENDING&#39; &#124; &#39;SIGNED&#39; &#124; &#39;PUBLISH_PENDING&#39; &#124; &#39;PUBLISHED&#39; &#124; &#39;CONFIRMATION_PENDING&#39; &#124; &#39;CONFIRMED&#39; &#124; &#39;REJECTED&#39; &#124; &#39;FAILED&#39;>** | Transaction status is not in this list | (optional) defaults to undefined|
| **filterBlockchainEq** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Exact blockchain match | (optional) defaults to undefined|
| **filterBlockchainNotEq** | [**&#39;AVALANCHE&#39; | &#39;ETHEREUM&#39; | &#39;XRP_LEDGER&#39; | &#39;POLYGON&#39; | &#39;BNBCHAIN&#39; | &#39;BASE&#39; | &#39;HEDERA&#39; | &#39;ARBITRUM&#39; | &#39;ONE_MONEY&#39; | &#39;SOLANA&#39; | &#39;TRON&#39; | &#39;BITCOIN&#39;**]**Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Exclude this blockchain | (optional) defaults to undefined|
| **filterBlockchainIn** | **Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Blockchain is in this list | (optional) defaults to undefined|
| **filterBlockchainNotIn** | **Array<&#39;AVALANCHE&#39; &#124; &#39;ETHEREUM&#39; &#124; &#39;XRP_LEDGER&#39; &#124; &#39;POLYGON&#39; &#124; &#39;BNBCHAIN&#39; &#124; &#39;BASE&#39; &#124; &#39;HEDERA&#39; &#124; &#39;ARBITRUM&#39; &#124; &#39;ONE_MONEY&#39; &#124; &#39;SOLANA&#39; &#124; &#39;TRON&#39; &#124; &#39;BITCOIN&#39;>** | Blockchain is not in this list | (optional) defaults to undefined|
| **filterAssetSymbolEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterAssetSymbolNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterAssetSymbolContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterAssetSymbolStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterAssetSymbolEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterAssetSymbolIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterAssetSymbolNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterAssetSymbolIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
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
| **filterQtyEq** | [**string**] | Equals | (optional) defaults to undefined|
| **filterQtyNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterQtyIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterQtyNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterQtyIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterQtyGt** | [**string**] | Greater than | (optional) defaults to undefined|
| **filterQtyGte** | [**string**] | Greater than or equal to | (optional) defaults to undefined|
| **filterQtyLt** | [**string**] | Less than | (optional) defaults to undefined|
| **filterQtyLte** | [**string**] | Less than or equal to | (optional) defaults to undefined|
| **filterOriginAddressEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterOriginAddressNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterOriginAddressContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterOriginAddressStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterOriginAddressEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterOriginAddressIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterOriginAddressNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterOriginAddressIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterDestinationAddressEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterDestinationAddressNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterDestinationAddressContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterDestinationAddressStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterDestinationAddressEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterDestinationAddressIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterDestinationAddressNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterDestinationAddressIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterTransactionIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterTransactionIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterTransactionIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterTransactionIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterTransactionIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterTransactionIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterTransactionIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterTransactionIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterTransactionHashEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterTransactionHashNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterTransactionHashContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterTransactionHashStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterTransactionHashEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterTransactionHashIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterTransactionHashNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterTransactionHashIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterExternalIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterExternalIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterExternalIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterExternalIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterExternalIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterExternalIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterExternalIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterExternalIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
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
| **filterCorrelationIdEq** | [**string**] | Exact match | (optional) defaults to undefined|
| **filterCorrelationIdNotEq** | [**string**] | Not equal to | (optional) defaults to undefined|
| **filterCorrelationIdContains** | [**string**] | Contains substring (case-insensitive) | (optional) defaults to undefined|
| **filterCorrelationIdStartsWith** | [**string**] | Starts with prefix (case-insensitive) | (optional) defaults to undefined|
| **filterCorrelationIdEndsWith** | [**string**] | Ends with suffix (case-insensitive) | (optional) defaults to undefined|
| **filterCorrelationIdIn** | **Array&lt;string&gt;** | Value is in the list | (optional) defaults to undefined|
| **filterCorrelationIdNotIn** | **Array&lt;string&gt;** | Value is not in the list | (optional) defaults to undefined|
| **filterCorrelationIdIsNull** | [**boolean**] | Check if field is null | (optional) defaults to undefined|
| **filterTypeEq** | [**&#39;DEPOSIT&#39; | &#39;WITHDRAWAL&#39; | &#39;WEB3_RAW&#39; | &#39;WEB3_SIGN&#39; | &#39;PASSKEY_RAW&#39; | &#39;PASSKEY_SIGN&#39; | &#39;PALISADE_TRANSFER&#39; | &#39;PALISADE_RAW&#39; | &#39;PALISADE_MANAGED&#39; | &#39;PALISADE_SIGN_PLAINTEXT&#39; | &#39;PALISADE_SWEEP&#39;**]**Array<&#39;DEPOSIT&#39; &#124; &#39;WITHDRAWAL&#39; &#124; &#39;WEB3_RAW&#39; &#124; &#39;WEB3_SIGN&#39; &#124; &#39;PASSKEY_RAW&#39; &#124; &#39;PASSKEY_SIGN&#39; &#124; &#39;PALISADE_TRANSFER&#39; &#124; &#39;PALISADE_RAW&#39; &#124; &#39;PALISADE_MANAGED&#39; &#124; &#39;PALISADE_SIGN_PLAINTEXT&#39; &#124; &#39;PALISADE_SWEEP&#39;>** | Exact transaction type match | (optional) defaults to undefined|
| **filterTypeNotEq** | [**&#39;DEPOSIT&#39; | &#39;WITHDRAWAL&#39; | &#39;WEB3_RAW&#39; | &#39;WEB3_SIGN&#39; | &#39;PASSKEY_RAW&#39; | &#39;PASSKEY_SIGN&#39; | &#39;PALISADE_TRANSFER&#39; | &#39;PALISADE_RAW&#39; | &#39;PALISADE_MANAGED&#39; | &#39;PALISADE_SIGN_PLAINTEXT&#39; | &#39;PALISADE_SWEEP&#39;**]**Array<&#39;DEPOSIT&#39; &#124; &#39;WITHDRAWAL&#39; &#124; &#39;WEB3_RAW&#39; &#124; &#39;WEB3_SIGN&#39; &#124; &#39;PASSKEY_RAW&#39; &#124; &#39;PASSKEY_SIGN&#39; &#124; &#39;PALISADE_TRANSFER&#39; &#124; &#39;PALISADE_RAW&#39; &#124; &#39;PALISADE_MANAGED&#39; &#124; &#39;PALISADE_SIGN_PLAINTEXT&#39; &#124; &#39;PALISADE_SWEEP&#39;>** | Exclude this transaction type | (optional) defaults to undefined|
| **filterTypeIn** | **Array<&#39;DEPOSIT&#39; &#124; &#39;WITHDRAWAL&#39; &#124; &#39;WEB3_RAW&#39; &#124; &#39;WEB3_SIGN&#39; &#124; &#39;PASSKEY_RAW&#39; &#124; &#39;PASSKEY_SIGN&#39; &#124; &#39;PALISADE_TRANSFER&#39; &#124; &#39;PALISADE_RAW&#39; &#124; &#39;PALISADE_MANAGED&#39; &#124; &#39;PALISADE_SIGN_PLAINTEXT&#39; &#124; &#39;PALISADE_SWEEP&#39;>** | Transaction type is in this list | (optional) defaults to undefined|
| **filterTypeNotIn** | **Array<&#39;DEPOSIT&#39; &#124; &#39;WITHDRAWAL&#39; &#124; &#39;WEB3_RAW&#39; &#124; &#39;WEB3_SIGN&#39; &#124; &#39;PASSKEY_RAW&#39; &#124; &#39;PASSKEY_SIGN&#39; &#124; &#39;PALISADE_TRANSFER&#39; &#124; &#39;PALISADE_RAW&#39; &#124; &#39;PALISADE_MANAGED&#39; &#124; &#39;PALISADE_SIGN_PLAINTEXT&#39; &#124; &#39;PALISADE_SWEEP&#39;>** | Transaction type is not in this list | (optional) defaults to undefined|
| **paginationPageSize** | [**number**] | Number of results per page (default 50, max 1000) | (optional) defaults to undefined|
| **paginationPageToken** | [**string**] | Token for pagination from previous response | (optional) defaults to undefined|
| **paginationOrderBy** | [**string**] | Field to order results by | (optional) defaults to undefined|
| **paginationOrder** | [**&#39;SORT_ORDER_ASC&#39; | &#39;SORT_ORDER_DESC&#39;**]**Array<&#39;SORT_ORDER_ASC&#39; &#124; &#39;SORT_ORDER_DESC&#39;>** | Sort order (ASC or DESC) | (optional) defaults to undefined|
| **search** | [**string**] | Case-insensitive free-text search over transaction ID, transaction hash, external ID, correlation ID, asset symbol, origin address, and destination address. | (optional) defaults to undefined|


### Return type

**V2ListWalletTransactionsResponse**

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

# **transactionsServiceListWalletTransactions2**
> V2ListWalletTransactionsResponse transactionsServiceListWalletTransactions2(transactionsServiceListWalletTransactions2Request)

List wallet transactions with optional filtering, sorting, and pagination. Supports both GET (bookmarkable, simple queries) and POST :list (complex filter objects as a JSON body).

### Example

```typescript
import {
    TransactionsApi,
    Configuration,
    TransactionsServiceListWalletTransactions2Request
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new TransactionsApi(configuration);

let vaultId: string; //The vault ID (default to undefined)
let walletId: string; //The wallet ID (default to undefined)
let transactionsServiceListWalletTransactions2Request: TransactionsServiceListWalletTransactions2Request; //

const { status, data } = await apiInstance.transactionsServiceListWalletTransactions2(
    vaultId,
    walletId,
    transactionsServiceListWalletTransactions2Request
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **transactionsServiceListWalletTransactions2Request** | **TransactionsServiceListWalletTransactions2Request**|  | |
| **vaultId** | [**string**] | The vault ID | defaults to undefined|
| **walletId** | [**string**] | The wallet ID | defaults to undefined|


### Return type

**V2ListWalletTransactionsResponse**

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

# **transactionsServiceRawTransaction**
> Transactionsv2Transaction transactionsServiceRawTransaction(transactionsServiceRawTransactionRequest)

Create a new raw transaction, and optionally publish it to the blockchain

### Example

```typescript
import {
    TransactionsApi,
    Configuration,
    TransactionsServiceRawTransactionRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new TransactionsApi(configuration);

let vaultId: string; //The vault ID (default to undefined)
let walletId: string; //The wallet ID (default to undefined)
let transactionsServiceRawTransactionRequest: TransactionsServiceRawTransactionRequest; //

const { status, data } = await apiInstance.transactionsServiceRawTransaction(
    vaultId,
    walletId,
    transactionsServiceRawTransactionRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **transactionsServiceRawTransactionRequest** | **TransactionsServiceRawTransactionRequest**|  | |
| **vaultId** | [**string**] | The vault ID | defaults to undefined|
| **walletId** | [**string**] | The wallet ID | defaults to undefined|


### Return type

**Transactionsv2Transaction**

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

# **transactionsServiceSignPlaintext**
> Transactionsv2Transaction transactionsServiceSignPlaintext(transactionsServiceSignPlaintextRequest)

(BETA) Create a new sign plaintext transaction

### Example

```typescript
import {
    TransactionsApi,
    Configuration,
    TransactionsServiceSignPlaintextRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new TransactionsApi(configuration);

let vaultId: string; //The vault ID (default to undefined)
let walletId: string; //The wallet ID (default to undefined)
let transactionsServiceSignPlaintextRequest: TransactionsServiceSignPlaintextRequest; //

const { status, data } = await apiInstance.transactionsServiceSignPlaintext(
    vaultId,
    walletId,
    transactionsServiceSignPlaintextRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **transactionsServiceSignPlaintextRequest** | **TransactionsServiceSignPlaintextRequest**|  | |
| **vaultId** | [**string**] | The vault ID | defaults to undefined|
| **walletId** | [**string**] | The wallet ID | defaults to undefined|


### Return type

**Transactionsv2Transaction**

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

# **transactionsServiceTransferTransaction**
> Transactionsv2Transaction transactionsServiceTransferTransaction(transactionsServiceTransferTransactionRequest)

Create a new transfer transaction

### Example

```typescript
import {
    TransactionsApi,
    Configuration,
    TransactionsServiceTransferTransactionRequest
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new TransactionsApi(configuration);

let vaultId: string; //The vault ID (default to undefined)
let walletId: string; //The wallet ID (default to undefined)
let transactionsServiceTransferTransactionRequest: TransactionsServiceTransferTransactionRequest; //

const { status, data } = await apiInstance.transactionsServiceTransferTransaction(
    vaultId,
    walletId,
    transactionsServiceTransferTransactionRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **transactionsServiceTransferTransactionRequest** | **TransactionsServiceTransferTransactionRequest**|  | |
| **vaultId** | [**string**] | The vault ID | defaults to undefined|
| **walletId** | [**string**] | The wallet ID | defaults to undefined|


### Return type

**Transactionsv2Transaction**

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

# **transactionsServiceUnfreezeTransaction**
> Transactionsv2Transaction transactionsServiceUnfreezeTransaction()

Unfreeze a transaction by ID

### Example

```typescript
import {
    TransactionsApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new TransactionsApi(configuration);

let vaultId: string; //The vault ID (default to undefined)
let walletId: string; //The wallet ID (default to undefined)
let transactionId: string; //The transaction ID (default to undefined)
let reason: string; //Reason for unfreezing the transaction (default to undefined)

const { status, data } = await apiInstance.transactionsServiceUnfreezeTransaction(
    vaultId,
    walletId,
    transactionId,
    reason
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **vaultId** | [**string**] | The vault ID | defaults to undefined|
| **walletId** | [**string**] | The wallet ID | defaults to undefined|
| **transactionId** | [**string**] | The transaction ID | defaults to undefined|
| **reason** | [**string**] | Reason for unfreezing the transaction | defaults to undefined|


### Return type

**Transactionsv2Transaction**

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

