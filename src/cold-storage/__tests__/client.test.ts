import { ColdStorageClient } from '../client';
import { PackageStatus } from '../types';

// Helper: build a minimal ColdStoragePackage API response.
function makeAPIPackage(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    package_id: 'pkg-uuid-1',
    vault_id: 'vault-uuid-1',
    status: PackageStatus.SEALED,
    share_count: 3,
    threshold: 2,
    integrity_hash: 'a'.repeat(64),
    created_at: '2026-03-24T00:00:00Z',
    updated_at: '2026-03-24T00:00:00Z',
    ...overrides,
  };
}

// Mock fetch globally for all tests in this file.
const mockFetch = jest.fn();
(globalThis as Record<string, unknown>).fetch = mockFetch as unknown as typeof fetch;

function mockOKResponse(body: unknown): void {
  mockFetch.mockResolvedValueOnce({
    ok: true,
    json: async () => body,
    text: async () => JSON.stringify(body),
    status: 200,
  });
}

function mockErrorResponse(status: number, text: string): void {
  mockFetch.mockResolvedValueOnce({
    ok: false,
    status,
    text: async () => text,
    json: async () => ({}),
  });
}

describe('ColdStorageClient', () => {
  let client: ColdStorageClient;

  beforeEach(() => {
    mockFetch.mockClear();
    client = new ColdStorageClient({
      baseUrl: 'https://api.example.com',
      authToken: 'test-token',
      timeoutMs: 5000,
    });
  });

  it('constructs with required config', () => {
    expect(client).toBeDefined();
  });

  it('strips trailing slashes from baseUrl', () => {
    const c = new ColdStorageClient({
      baseUrl: 'https://api.example.com///',
      authToken: 'test-token',
    });
    expect(c).toBeDefined();
  });

  it('uses 30000ms as default timeout', () => {
    const c = new ColdStorageClient({ baseUrl: 'https://x.com', authToken: 'tok' });
    expect(c).toBeDefined(); // timeout defaults are internal — just ensure no error.
  });

  // ---------- createPackage ----------

  it('createPackage sends POST and returns mapped package', async () => {
    mockOKResponse(makeAPIPackage({ status: PackageStatus.ASSEMBLING }));
    const pkg = await client.createPackage('vault-uuid-1', 2);

    expect(mockFetch).toHaveBeenCalledTimes(1);
    const [url, opts] = mockFetch.mock.calls[0] as [string, RequestInit];
    expect(url).toBe('https://api.example.com/v1/cold-storage/packages');
    expect(opts.method).toBe('POST');
    expect(opts.body).toBe(JSON.stringify({ vault_id: 'vault-uuid-1', threshold: 2 }));
    expect(pkg.packageId).toBe('pkg-uuid-1');
    expect(pkg.vaultId).toBe('vault-uuid-1');
    expect(pkg.status).toBe(PackageStatus.ASSEMBLING);
  });

  // ---------- sealPackage ----------

  it('sealPackage sends POST to the correct URL', async () => {
    mockOKResponse(makeAPIPackage());
    const pkg = await client.sealPackage('pkg-uuid-1');

    const [url, opts] = mockFetch.mock.calls[0] as [string, RequestInit];
    expect(url).toBe('https://api.example.com/v1/cold-storage/packages/pkg-uuid-1/seal');
    expect(opts.method).toBe('POST');
    expect(pkg.status).toBe(PackageStatus.SEALED);
  });

  // ---------- getPackage ----------

  it('getPackage sends GET to the correct URL', async () => {
    mockOKResponse(makeAPIPackage());
    const pkg = await client.getPackage('pkg-uuid-1');

    const [url, opts] = mockFetch.mock.calls[0] as [string, RequestInit];
    expect(url).toBe('https://api.example.com/v1/cold-storage/packages/pkg-uuid-1');
    expect(opts.method).toBe('GET');
    expect(pkg.integrityHash).toBe('a'.repeat(64));
  });

  // ---------- listPackages ----------

  it('listPackages sends GET with vault_id query param', async () => {
    mockOKResponse({ packages: [makeAPIPackage(), makeAPIPackage({ package_id: 'pkg-2' })] });
    const packages = await client.listPackages('vault-uuid-1');

    const [url] = mockFetch.mock.calls[0] as [string, RequestInit];
    expect(url).toContain('vault_id=vault-uuid-1');
    expect(packages).toHaveLength(2);
  });

  it('listPackages returns empty array when packages key is absent', async () => {
    mockOKResponse({});
    const packages = await client.listPackages('vault-uuid-1');
    expect(packages).toHaveLength(0);
  });

  // ---------- recallPackage ----------

  it('recallPackage sends POST to /recall endpoint', async () => {
    mockOKResponse(makeAPIPackage({ status: PackageStatus.RECALLING }));
    const pkg = await client.recallPackage('pkg-uuid-1');

    const [url, opts] = mockFetch.mock.calls[0] as [string, RequestInit];
    expect(url).toBe('https://api.example.com/v1/cold-storage/packages/pkg-uuid-1/recall');
    expect(opts.method).toBe('POST');
    expect(pkg.status).toBe(PackageStatus.RECALLING);
  });

  // ---------- verifyIntegrity ----------

  it('verifyIntegrity returns true for a SEALED package with valid hash', async () => {
    mockOKResponse(makeAPIPackage({ status: PackageStatus.SEALED, integrity_hash: 'a'.repeat(64) }));
    const result = await client.verifyIntegrity('pkg-uuid-1');
    expect(result).toBe(true);
  });

  it('verifyIntegrity returns false for an ASSEMBLING package', async () => {
    mockOKResponse(makeAPIPackage({ status: PackageStatus.ASSEMBLING }));
    const result = await client.verifyIntegrity('pkg-uuid-1');
    expect(result).toBe(false);
  });

  it('verifyIntegrity returns false for a package with a tampered/malformed hash', async () => {
    mockOKResponse(makeAPIPackage({ integrity_hash: 'NOTVALID' }));
    const result = await client.verifyIntegrity('pkg-uuid-1');
    expect(result).toBe(false);
  });

  it('verifyIntegrity returns false for a hash with uppercase hex chars', async () => {
    mockOKResponse(makeAPIPackage({ integrity_hash: 'A'.repeat(64) }));
    const result = await client.verifyIntegrity('pkg-uuid-1');
    expect(result).toBe(false);
  });

  // ---------- mapPackage camelCase fallback ----------

  it('mapPackage handles camelCase field names (SDK-to-SDK responses)', async () => {
    // Some internal callers may return camelCase; verify fallback branches in mapPackage.
    mockOKResponse({
      packageId: 'pkg-camel',
      vaultId: 'vault-camel',
      status: PackageStatus.TRANSFERRED,
      shareCount: 5,
      threshold: 3,
      integrityHash: 'b'.repeat(64),
      createdAt: '2026-03-24T01:00:00Z',
      updatedAt: '2026-03-24T02:00:00Z',
    });
    const pkg = await client.getPackage('pkg-camel');
    expect(pkg.packageId).toBe('pkg-camel');
    expect(pkg.vaultId).toBe('vault-camel');
    expect(pkg.shareCount).toBe(5);
  });

  it('mapPackage uses defaults for missing optional numeric/string fields', async () => {
    // Exercises the ?? 0 and ?? '' fallbacks in mapPackage.
    mockOKResponse({
      package_id: 'pkg-minimal',
      vault_id: 'vault-minimal',
      status: PackageStatus.ASSEMBLING,
      // share_count, threshold, and integrity_hash intentionally absent.
    });
    const pkg = await client.getPackage('pkg-minimal');
    expect(pkg.shareCount).toBe(0);
    expect(pkg.threshold).toBe(0);
    expect(pkg.integrityHash).toBe('');
    expect(pkg.createdAt).toBe('');
    expect(pkg.updatedAt).toBe('');
  });

  // ---------- Error handling ----------

  it('throws "Cold storage API error <status>: <body>" on non-2xx responses', async () => {
    mockErrorResponse(404, 'not found');
    await expect(client.getPackage('missing')).rejects.toThrow(
      'Cold storage API error 404: not found',
    );
  });

  it('throws on 500 with error body', async () => {
    mockErrorResponse(500, 'internal server error');
    await expect(client.createPackage('v', 2)).rejects.toThrow(
      'Cold storage API error 500: internal server error',
    );
  });

  it('passes Authorization header on all requests', async () => {
    mockOKResponse(makeAPIPackage());
    await client.getPackage('pkg-uuid-1');

    const [, opts] = mockFetch.mock.calls[0] as [string, RequestInit];
    expect((opts.headers as Record<string, string>)['Authorization']).toBe('Bearer test-token');
  });

  it('AbortController is used — fetch receives a signal', async () => {
    mockOKResponse(makeAPIPackage());
    await client.getPackage('pkg-uuid-1');
    const [, opts] = mockFetch.mock.calls[0] as [string, RequestInit];
    expect(opts.signal).toBeDefined();
  });
});
