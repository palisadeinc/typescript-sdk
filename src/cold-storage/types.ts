/** Status of a cold storage package in its lifecycle. */
export enum PackageStatus {
  /** Package is being assembled with encrypted key shares. */
  ASSEMBLING = 'ASSEMBLING',
  /** Package is sealed and ready for offline transfer. */
  SEALED = 'SEALED',
  /** Package has been transferred to offline storage. */
  TRANSFERRED = 'TRANSFERRED',
  /** Package is being recalled from offline storage. */
  RECALLING = 'RECALLING',
  /** Package has been fully restored and verified. */
  RESTORED = 'RESTORED',
}

/** A cold storage package containing encrypted MPC key shares for offline custody. */
export interface ColdStoragePackage {
  /** Unique package identifier. */
  packageId: string;
  /** Vault this package belongs to. */
  vaultId: string;
  /** Current lifecycle status. */
  status: PackageStatus;
  /** Number of encrypted key shares in this package. */
  shareCount: number;
  /** Threshold required to reconstruct the key. */
  threshold: number;
  /** SHA-256 integrity hash of the sealed package. */
  integrityHash: string;
  /** ISO 8601 timestamp of package creation. */
  createdAt: string;
  /** ISO 8601 timestamp of last status change. */
  updatedAt: string;
}

/** Configuration for the cold storage client. */
export interface ColdStorageConfig {
  /** Base URL of the transaction service. */
  baseUrl: string;
  /** Authentication token. */
  authToken: string;
  /** Request timeout in milliseconds (default: 30000). */
  timeoutMs?: number;
}

/** Result of a package integrity verification. */
export interface IntegrityResult {
  /** Whether the package has a structurally valid integrity hash. */
  valid: boolean;
  /** Package identifier. */
  packageId: string;
  /** Current lifecycle status of the package. */
  status: PackageStatus;
  /** SHA-256 integrity hash as returned by the API (64 hex chars when valid). */
  integrityHash: string;
  /** Populated when valid === false; describes why verification failed. */
  reason?: string;
}
