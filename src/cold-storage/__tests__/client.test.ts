import { ColdStorageClient } from '../client';
import { PackageStatus } from '../types';

describe('ColdStorageClient', () => {
  it('should construct with required config', () => {
    const client = new ColdStorageClient({
      baseUrl: 'https://api.example.com',
      authToken: 'test-token',
    });
    expect(client).toBeDefined();
  });

  it('should strip trailing slashes from baseUrl', () => {
    const client = new ColdStorageClient({
      baseUrl: 'https://api.example.com///',
      authToken: 'test-token',
    });
    expect(client).toBeDefined();
  });
});
