# V2SubscriptionFilter


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**webhookId** | [**V2StringFilter**](V2StringFilter.md) |  | [optional] [default to undefined]
**domain** | [**V2SubscriptionDomain**](V2SubscriptionDomain.md) |  | [optional] [default to undefined]
**scope** | [**V2SubscriptionScope**](V2SubscriptionScope.md) |  | [optional] [default to undefined]
**createdAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]
**updatedAt** | [**V2TimestampFilter**](V2TimestampFilter.md) |  | [optional] [default to undefined]

## Example

```typescript
import { V2SubscriptionFilter } from '@palisade-inc/typescript-sdk';

const instance: V2SubscriptionFilter = {
    id,
    webhookId,
    domain,
    scope,
    createdAt,
    updatedAt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
