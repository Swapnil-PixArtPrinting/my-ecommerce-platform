export interface StoreConfig {
  storeName: string;
  currency: string;
  timezone: string;
}

export interface TenantConfig {
  tenantId: string;
  features: string[];
  maxProducts: number;
}
