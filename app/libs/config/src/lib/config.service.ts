import { Injectable } from '@nestjs/common';
import { StoreConfig, TenantConfig } from './interfaces/config.interface';

@Injectable()
export class ConfigService {
  private storeConfig: StoreConfig = {
    storeName: 'My Demo Store',
    currency: 'USD',
    timezone: 'UTC'
  };

  private tenantConfig: TenantConfig = {
    tenantId: 'demo-tenant',
    features: ['products', 'orders', 'customers'],
    maxProducts: 1000
  };

  getStoreConfig(): StoreConfig {
    return this.storeConfig;
  }

  getTenantConfig(): TenantConfig {
    return this.tenantConfig;
  }

  isFeatureEnabled(feature: string): boolean {
    return this.tenantConfig.features.includes(feature);
  }
}
