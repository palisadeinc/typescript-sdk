import { ColdStoragePackage, PackageStatus } from './types';

/** Validate that a cold storage package has a valid integrity hash.
 * Returns true if the package is in a state where integrity can be verified
 * and the hash is present and non-empty. */
export function validatePackageIntegrity(pkg: ColdStoragePackage): boolean {
  // Only sealed or later packages have integrity hashes
  const verifiableStates: PackageStatus[] = [
    PackageStatus.SEALED,
    PackageStatus.TRANSFERRED,
    PackageStatus.RECALLING,
    PackageStatus.RESTORED,
  ];
  if (!verifiableStates.includes(pkg.status)) {
    return false;
  }
  return pkg.integrityHash !== '' && pkg.integrityHash.length === 64; // SHA-256 hex
}
