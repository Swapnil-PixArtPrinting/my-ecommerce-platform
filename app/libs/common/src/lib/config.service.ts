import { Injectable, NotFoundException } from '@nestjs/common';
import { StoreConfig, StoreIdentifier } from './interfaces/store.interface';

@Injectable()
export class ConfigService {
	private storeConfigs: Map<string, StoreConfig> = new Map([
		// pixart/gifta/gb configuration
		[
			'pixart:gifta:gb',
			{
				brandId: 'pixart',
				storeId: 'gifta',
				region: 'gb',
				commerceProvider: 'commerce-tools',
				config: {
					projectKey: 'pixart-gifta-gb',
					clientId: 'gifta-gb-client',
					clientSecret: 'your-secret',
					apiEndpoint: 'https://api.europe-west1.gcp.commercetools.com',
				},
			},
		],
		// pixart/eazyflyer/de configuration
		[
			'pixart:eazyflyer:de',
			{
				brandId: 'pixart',
				storeId: 'eazyflyer',
				region: 'de',
				commerceProvider: 'one-commerce',
				config: {
					apiKey: 'eazyflyer-de-key',
					endpoint: 'https://api.one-commerce.example.com',
					region: 'eu-central-1',
				},
			},
		],
	]);

	private currentStore?: StoreConfig;

	setCurrentStore(identifier: StoreIdentifier): void {
		const key = this.getStoreKey(identifier);
		const config = this.storeConfigs.get(key);

		if (!config) {
			throw new NotFoundException(`Store configuration not found for ${key}`);
		}

		this.currentStore = config;
	}

	getCurrentStore(): StoreConfig {
		if (!this.currentStore) {
			throw new Error('No store currently selected. Call setCurrentStore first.');
		}
		return this.currentStore;
	}

	getStoreConfig(identifier: StoreIdentifier): StoreConfig {
		const key = this.getStoreKey(identifier);
		const config = this.storeConfigs.get(key);

		if (!config) {
			throw new NotFoundException(`Store configuration not found for ${key}`);
		}

		return config;
	}

	private getStoreKey(identifier: StoreIdentifier): string {
		return `${identifier.brandId}:${identifier.storeId}:${identifier.region}`;
	}

	getAllStores(): StoreConfig[] {
		return Array.from(this.storeConfigs.values());
	}

	getCommerceProviderConfig(): { provider: string; config: any } {
		const store = this.getCurrentStore();
		return {
			provider: store.commerceProvider,
			config: store.config,
		};
	}
}
