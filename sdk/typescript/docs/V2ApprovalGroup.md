# V2ApprovalGroup


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**approvers** | **Array&lt;string&gt;** | A list of users in the approval group | [default to undefined]
**requiredApproverCount** | **number** | The required approver count | [default to undefined]
**sourceType** | [**V2SourceType**](V2SourceType.md) |  | [default to undefined]
**timeoutDuration** | **string** | Approval timeout duration. Defaults to 1 hour (3600s) if not specified. Minimum 5 minutes, maximum 24 hours. | [optional] [default to undefined]
**status** | [**V2ApprovalGroupStatus**](V2ApprovalGroupStatus.md) |  | [optional] [default to undefined]
**approvalSetId** | **string** | The approval set ID for pending changes | [optional] [readonly] [default to undefined]
**targetScope** | [**V2ApprovalGroupTargetScope**](V2ApprovalGroupTargetScope.md) |  | [optional] [default to undefined]
**targetId** | **string** | The target organization or wallet ID for the approval group | [optional] [readonly] [default to undefined]

## Example

```typescript
import { V2ApprovalGroup } from '@palisade-inc/typescript-sdk';

const instance: V2ApprovalGroup = {
    approvers,
    requiredApproverCount,
    sourceType,
    timeoutDuration,
    status,
    approvalSetId,
    targetScope,
    targetId,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
