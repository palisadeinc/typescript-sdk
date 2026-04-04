import { ColdStoragePackage, PackageStatus } from './types';

// SHA-256 produces exactly 64 lowercase hex characters.
// Uppercase hex, non-hex characters, or incorrect length all return false (FR-004).
const sha256HexRegex = /^[0-9a-f]{64}$/;

/** Validate that a cold storage package has a valid integrity hash.
 *
 * Returns true iff:
 *   1. pkg.status is one of SEALED, TRANSFERRED, RECALLING, or RESTORED.
 *      (ASSEMBLING packages have no hash yet.)
 *   2. pkg.integrityHash matches /^[0-9a-f]{64}$/ (64 lowercase hex chars).
 *
 * This is a structural check against API-returned metadata only.
 * Cryptographic verification of the offline bundle is performed by the backend.
 */
export function validatePackageIntegrity(pkg: ColdStoragePackage): boolean {
  const verifiableStates: PackageStatus[] = [
    PackageStatus.SEALED,
    PackageStatus.TRANSFERRED,
    PackageStatus.RECALLING,
    PackageStatus.RESTORED,
  ];
  if (!verifiableStates.includes(pkg.status)) {
    return false;
  }
  return sha256HexRegex.test(pkg.integrityHash);
}
