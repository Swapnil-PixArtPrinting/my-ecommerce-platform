import { CommerceProvider, CommerceProviderType } from '../interfaces/commerce-provider.interface';
import { CommerceToolsProvider } from '../providers/commerce-tools.provider';
import { OneCommerceProvider } from '../providers/one-commerce.provider';
import {
	CustomerNormalizer,
	ProductNormalizer,
	CommerceToolsCustomerNormalizer,
	CommerceToolsProductNormalizer,
	OneCommerceCustomerNormalizer,
	OneCommerceProductNormalizer,
} from '../normalizers/data-normalizers';

export interface ProviderConfig {
	provider: CommerceProvider;
	customerNormalizer: CustomerNormalizer;
	productNormalizer: ProductNormalizer;
}

export class CommerceProviderFactory {
	private static providerMap = new Map<CommerceProviderType, () => ProviderConfig>([
		[
			CommerceProviderType.COMMERCE_TOOLS,
			() => ({
				provider: new CommerceToolsProvider(),
				customerNormalizer: new CommerceToolsCustomerNormalizer(),
				productNormalizer: new CommerceToolsProductNormalizer(),
			}),
		],
		[
			CommerceProviderType.ONE_COMMERCE,
			() => ({
				provider: new OneCommerceProvider(),
				customerNormalizer: new OneCommerceCustomerNormalizer(),
				productNormalizer: new OneCommerceProductNormalizer(),
			}),
		],
	]);

	static createProvider(type: CommerceProviderType): ProviderConfig {
		const factory = this.providerMap.get(type);
		if (!factory) {
			throw new Error(`Unsupported provider type: ${type}`);
		}
		return factory();
	}

	static registerProvider(type: CommerceProviderType, factory: () => ProviderConfig): void {
		this.providerMap.set(type, factory);
	}
}
