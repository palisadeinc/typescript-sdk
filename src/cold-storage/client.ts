import { ColdStorageConfig, ColdStoragePackage, PackageStatus } from './types';
import { validatePackageIntegrity } from './integrity';

/** Client for managing cold storage packages via the Palisade API. */
export class ColdStorageClient {
  private readonly baseUrl: string;
  private readonly authToken: string;
  private readonly timeoutMs: number;

  constructor(config: ColdStorageConfig) {
    this.baseUrl = config.baseUrl.replace(/\/+$/, '');
    this.authToken = config.authToken;
    this.timeoutMs = config.timeoutMs ?? 30000;
  }

  /** Create a new cold storage package for a vault's key shares. */
  async createPackage(vaultId: string, threshold: number): Promise<ColdStoragePackage> {
    const response = await this.request('POST', '/v1/cold-storage/packages', {
      vault_id: vaultId,
      threshold,
    });
    return this.mapPackage(response);
  }

  /** Seal a package, finalizing its contents for offline transfer. */
  async sealPackage(packageId: string): Promise<ColdStoragePackage> {
    const response = await this.request('POST', `/v1/cold-storage/packages/${encodeURIComponent(packageId)}/seal`, {});
    return this.mapPackage(response);
  }

  /** Get the current status and details of a cold storage package. */
  async getPackage(packageId: string): Promise<ColdStoragePackage> {
    const response = await this.request('GET', `/v1/cold-storage/packages/${encodeURIComponent(packageId)}`);
    return this.mapPackage(response);
  }

  /** List all cold storage packages for a vault. */
  async listPackages(vaultId: string): Promise<ColdStoragePackage[]> {
    const response = await this.request('GET', `/v1/cold-storage/packages?vault_id=${encodeURIComponent(vaultId)}`);
    const packages = (response.packages ?? []) as Record<string, unknown>[];
    return packages.map((p) => this.mapPackage(p));
  }

  /** Initiate recall of a cold storage package for online restoration. */
  async recallPackage(packageId: string): Promise<ColdStoragePackage> {
    const response = await this.request('POST', `/v1/cold-storage/packages/${encodeURIComponent(packageId)}/recall`, {});
    return this.mapPackage(response);
  }

  /** Verify the integrity of a cold storage package using its hash. */
  async verifyIntegrity(packageId: string): Promise<boolean> {
    const pkg = await this.getPackage(packageId);
    return validatePackageIntegrity(pkg);
  }

  private async request(method: string, path: string, body?: unknown): Promise<Record<string, unknown>> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      // Only set Content-Type when a body is present. Setting it unconditionally
      // on GET requests triggers a CORS preflight that may fail when the server
      // does not handle OPTIONS, and is semantically incorrect per RFC 7231.
      const headers: Record<string, string> = {
        'Authorization': `Bearer ${this.authToken}`,
      };
      if (body !== undefined) {
        headers['Content-Type'] = 'application/json';
      }
      const options: RequestInit = {
        method,
        headers,
        signal: controller.signal,
      };
      if (body !== undefined) {
        options.body = JSON.stringify(body);
      }
      const response = await fetch(`${this.baseUrl}${path}`, options);
      if (!response.ok) {
        const text = await response.text();
        throw new Error(`Cold storage API error ${response.status}: ${text}`);
      }
      return await response.json() as Record<string, unknown>;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  private mapPackage(raw: Record<string, unknown>): ColdStoragePackage {
    return {
      packageId: raw.package_id as string ?? raw.packageId as string,
      vaultId: raw.vault_id as string ?? raw.vaultId as string,
      status: (raw.status as PackageStatus) ?? PackageStatus.ASSEMBLING,
      shareCount: (raw.share_count as number) ?? (raw.shareCount as number) ?? 0,
      threshold: (raw.threshold as number) ?? 0,
      integrityHash: (raw.integrity_hash as string) ?? (raw.integrityHash as string) ?? '',
      createdAt: (raw.created_at as string) ?? (raw.createdAt as string) ?? '',
      updatedAt: (raw.updated_at as string) ?? (raw.updatedAt as string) ?? '',
    };
  }
}
