export interface StoreConfig {
	brandId: string; // e.g., 'pixart'
	storeId: string; // e.g., 'gifta', 'eazyflyer'
	region: string; // e.g., 'gb', 'de'
	commerceProvider: string; // e.g., 'commerce-tools', 'one-commerce'
	config: {
		[key: string]: any; // Provider-specific configuration
	};
}

export interface StoreIdentifier {
	brandId: string;
	storeId: string;
	region: string;
}
