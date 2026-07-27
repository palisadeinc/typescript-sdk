# ComplianceApi

All URIs are relative to *https://api.sandbox.palisade.co*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**complianceServiceGetNotabeneCustomerToken**](#complianceservicegetnotabenecustomertoken) | **GET** /v2/notabene/token | Create customer tokens|
|[**complianceServiceGetNotabeneVASPSearch**](#complianceservicegetnotabenevaspsearch) | **GET** /v2/notabene/search | Search for VASPs|

# **complianceServiceGetNotabeneCustomerToken**
> V2GetNotabeneCustomerTokenResponse complianceServiceGetNotabeneCustomerToken()

Create a new notabene customer token

### Example

```typescript
import {
    ComplianceApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new ComplianceApi(configuration);

const { status, data } = await apiInstance.complianceServiceGetNotabeneCustomerToken();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**V2GetNotabeneCustomerTokenResponse**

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

# **complianceServiceGetNotabeneVASPSearch**
> V2GetNotabeneVASPSearchResponse complianceServiceGetNotabeneVASPSearch()

Search for VASPs using the notabene search endpoint

### Example

```typescript
import {
    ComplianceApi,
    Configuration
} from '@palisade-inc/typescript-sdk';

const configuration = new Configuration();
const apiInstance = new ComplianceApi(configuration);

let q: string; // (optional) (default to undefined)
let emailDomain: string; // (optional) (default to undefined)
let chainalysisName: string; // (optional) (default to undefined)
let hasAdmin: boolean; // (optional) (default to undefined)
let badge: string; // (optional) (default to undefined)
let jurisdictions: string; // (optional) (default to undefined)
let fields: string; // (optional) (default to undefined)
let page: number; // (optional) (default to undefined)
let perPage: number; // (optional) (default to undefined)
let order: string; // (optional) (default to undefined)
let all: boolean; // (optional) (default to undefined)
let listingType: string; // (optional) (default to undefined)
let includeUncheckedVasps: boolean; // (optional) (default to undefined)
let includeActiveSendersOnly: boolean; // (optional) (default to undefined)
let includeActiveReceiversOnly: boolean; // (optional) (default to undefined)
let regulatoryStatus: string; // (optional) (default to undefined)
let networkStatus: string; // (optional) (default to undefined)
let asset: string; // (optional) (default to undefined)
let reviewedByVaspDid: string; // (optional) (default to undefined)
let showJurisdictionStatus: boolean; // (optional) (default to undefined)
let reviewValue: string; // (optional) (default to undefined)
let reviewIncludeInWidget: Array<string>; // (optional) (default to undefined)
let filterByJurisdictionStatus: string; // (optional) (default to undefined)

const { status, data } = await apiInstance.complianceServiceGetNotabeneVASPSearch(
    q,
    emailDomain,
    chainalysisName,
    hasAdmin,
    badge,
    jurisdictions,
    fields,
    page,
    perPage,
    order,
    all,
    listingType,
    includeUncheckedVasps,
    includeActiveSendersOnly,
    includeActiveReceiversOnly,
    regulatoryStatus,
    networkStatus,
    asset,
    reviewedByVaspDid,
    showJurisdictionStatus,
    reviewValue,
    reviewIncludeInWidget,
    filterByJurisdictionStatus
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **q** | [**string**] |  | (optional) defaults to undefined|
| **emailDomain** | [**string**] |  | (optional) defaults to undefined|
| **chainalysisName** | [**string**] |  | (optional) defaults to undefined|
| **hasAdmin** | [**boolean**] |  | (optional) defaults to undefined|
| **badge** | [**string**] |  | (optional) defaults to undefined|
| **jurisdictions** | [**string**] |  | (optional) defaults to undefined|
| **fields** | [**string**] |  | (optional) defaults to undefined|
| **page** | [**number**] |  | (optional) defaults to undefined|
| **perPage** | [**number**] |  | (optional) defaults to undefined|
| **order** | [**string**] |  | (optional) defaults to undefined|
| **all** | [**boolean**] |  | (optional) defaults to undefined|
| **listingType** | [**string**] |  | (optional) defaults to undefined|
| **includeUncheckedVasps** | [**boolean**] |  | (optional) defaults to undefined|
| **includeActiveSendersOnly** | [**boolean**] |  | (optional) defaults to undefined|
| **includeActiveReceiversOnly** | [**boolean**] |  | (optional) defaults to undefined|
| **regulatoryStatus** | [**string**] |  | (optional) defaults to undefined|
| **networkStatus** | [**string**] |  | (optional) defaults to undefined|
| **asset** | [**string**] |  | (optional) defaults to undefined|
| **reviewedByVaspDid** | [**string**] |  | (optional) defaults to undefined|
| **showJurisdictionStatus** | [**boolean**] |  | (optional) defaults to undefined|
| **reviewValue** | [**string**] |  | (optional) defaults to undefined|
| **reviewIncludeInWidget** | **Array&lt;string&gt;** |  | (optional) defaults to undefined|
| **filterByJurisdictionStatus** | [**string**] |  | (optional) defaults to undefined|


### Return type

**V2GetNotabeneVASPSearchResponse**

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

