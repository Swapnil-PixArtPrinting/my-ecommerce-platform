export interface CommerceProvider {
	// Customer methods
	getCustomerById(id: string): Promise<any>;
	getCustomerByEmail(email: string): Promise<any>;
	saveCustomer(data: any): Promise<any>;

	// Product methods
	getProduct(id: string): Promise<any>;
	getProducts(): Promise<any[]>;
	createProduct(data: any): Promise<any>;
}

// Enums for provider types
export enum CommerceProviderType {
	COMMERCE_TOOLS = 'commerce-tools',
	ONE_COMMERCE = 'one-commerce',
}
