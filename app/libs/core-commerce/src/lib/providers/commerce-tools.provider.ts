import { CommerceProvider } from '../interfaces/commerce-provider.interface';

export class CommerceToolsProvider implements CommerceProvider {
	async getCustomerById(id: string) {
		// Simulated commerce-tools SDK call
		return {
			id,
			customerNumber: `CT-${id}`, // commerce-tools specific
			email: `customer-${id}@example.com`,
			// commerce-tools specific format
			addresses: [],
			customFields: {},
		};
	}

	async getCustomerByEmail(email: string) {
		const id = email.split('@')[0].replace('customer-', '');
		return this.getCustomerById(id);
	}

	async saveCustomer(data: any) {
		// Simulated commerce-tools specific transformation
		return {
			...data,
			customerNumber: `CT-${Date.now()}`,
			version: 1,
			createdAt: new Date(),
			lastModifiedAt: new Date(),
		};
	}

	async getProduct(id: string) {
		// Simulated commerce-tools product format
		return {
			id,
			key: `ct-product-${id}`,
			masterData: {
				current: {
					name: { en: `Product ${id}` },
					description: { en: `Description for ${id}` },
					masterVariant: {
						prices: [{ value: { centAmount: 9999, currencyCode: 'USD' } }],
					},
				},
			},
		};
	}

	async getProducts() {
		// Return sample products in commerce-tools format
		return [await this.getProduct('1'), await this.getProduct('2')];
	}

	async createProduct(data: any) {
		return {
			...data,
			key: `ct-product-${Date.now()}`,
			version: 1,
		};
	}
}
