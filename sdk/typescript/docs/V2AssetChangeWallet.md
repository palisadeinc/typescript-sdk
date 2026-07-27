# V2AssetChangeWallet


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**address** | **string** | The blockchain address of the wallet | [default to undefined]
**walletId** | **string** | The wallet ID that is part of this change, populated only if it belongs to the same organization that is party to the transaction | [optional] [default to undefined]
**subAccountAddress** | **string** | The Rosetta SubAccount address (e.g., SPL token account address for Solana, contract-specific state address for other chains). This represents the actual on-chain address where the asset resides, while \&#39;address\&#39; contains the owner wallet address. | [optional] [default to undefined]
**vaultId** | **string** | The vault ID for the wallet that is part of this change, populated only if it belongs to the same organization that is party to the transaction | [optional] [default to undefined]

## Example

```typescript
import { V2AssetChangeWallet } from '@palisade-inc/typescript-sdk';

const instance: V2AssetChangeWallet = {
    address,
    walletId,
    subAccountAddress,
    vaultId,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
