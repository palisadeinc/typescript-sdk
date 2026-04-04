import { validatePackageIntegrity } from '../integrity';
import { ColdStoragePackage, PackageStatus } from '../types';

function makePackage(overrides: Partial<ColdStoragePackage> = {}): ColdStoragePackage {
  return {
    packageId: 'pkg-1',
    vaultId: 'vault-1',
    status: PackageStatus.SEALED,
    shareCount: 3,
    threshold: 2,
    integrityHash: 'a'.repeat(64),
    createdAt: '2026-03-24T00:00:00Z',
    updatedAt: '2026-03-24T00:00:00Z',
    ...overrides,
  };
}

describe('validatePackageIntegrity', () => {
  it('returns true for sealed package with valid hash', () => {
    expect(validatePackageIntegrity(makePackage())).toBe(true);
  });

  it('returns false for assembling package', () => {
    expect(validatePackageIntegrity(makePackage({ status: PackageStatus.ASSEMBLING }))).toBe(false);
  });

  it('returns false for empty integrity hash', () => {
    expect(validatePackageIntegrity(makePackage({ integrityHash: '' }))).toBe(false);
  });

  it('returns false for wrong-length hash', () => {
    expect(validatePackageIntegrity(makePackage({ integrityHash: 'abc123' }))).toBe(false);
  });

  it('returns true for transferred package with valid hash', () => {
    expect(validatePackageIntegrity(makePackage({ status: PackageStatus.TRANSFERRED }))).toBe(true);
  });

  it('returns true for restored package with valid hash', () => {
    expect(validatePackageIntegrity(makePackage({ status: PackageStatus.RESTORED }))).toBe(true);
  });
});
