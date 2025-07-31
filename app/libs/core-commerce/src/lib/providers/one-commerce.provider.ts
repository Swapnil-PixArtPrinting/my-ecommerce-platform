import { CommerceProvider } from '../interfaces/commerce-provider.interface';

export class OneCommerceProvider implements CommerceProvider {
	async getCustomerById(id: string) {
		// Simulated one-commerce SDK call
		return {
			userId: id, // one-commerce specific
			userEmail: `customer-${id}@example.com`,
			// one-commerce specific format
			userProfile: {
				shippingAddresses: [],
				preferences: {},
			},
		};
	}

	async getCustomerByEmail(email: string) {
		const id = email.split('@')[0].replace('customer-', '');
		return this.getCustomerById(id);
	}

	async saveCustomer(data: any) {
		// Simulated one-commerce specific transformation
		return {
			...data,
			userId: `OC-${Date.now()}`,
			createdTimestamp: Date.now(),
			lastUpdated: Date.now(),
		};
	}

	async getProduct(id: string) {
		// Simulated one-commerce product format
		return {
			productId: id,
			sku: `oc-${id}`,
			details: {
				productName: `Product ${id}`,
				productDescription: `Description for ${id}`,
				pricing: {
					basePrice: 99.99,
					currency: 'USD',
				},
			},
		};
	}

	async getProducts() {
		// Return sample products in one-commerce format
		return [await this.getProduct('1'), await this.getProduct('2')];
	}

	async createProduct(data: any) {
		return {
			...data,
			sku: `oc-${Date.now()}`,
			timestamp: Date.now(),
		};
	}
}
