import {
	NormalizedCustomer,
	NormalizedProduct,
	DataNormalizer,
} from '../interfaces/normalized-data.interface';

export abstract class CustomerNormalizer implements DataNormalizer<any, NormalizedCustomer> {
	abstract normalize(data: any): NormalizedCustomer;
}

export abstract class ProductNormalizer implements DataNormalizer<any, NormalizedProduct> {
	abstract normalize(data: any): NormalizedProduct;
}

// Commerce Tools Normalizers
export class CommerceToolsCustomerNormalizer extends CustomerNormalizer {
	normalize(data: any): NormalizedCustomer {
		const now = new Date();
		return {
			id: data.id,
			email: data.email,
			isActive: true,
			storeName: undefined,
			createdAt: data.createdAt ? new Date(data.createdAt) : now,
			updatedAt: data.lastModifiedAt ? new Date(data.lastModifiedAt) : now,
		};
	}
}

export class CommerceToolsProductNormalizer extends ProductNormalizer {
	normalize(data: any): NormalizedProduct {
		return {
			id: data.id,
			name: data.masterData.current.name.en,
			description: data.masterData.current.description.en,
			price: data.masterData.current.masterVariant.prices[0].value.centAmount / 100,
			stock: 10,
		};
	}
}

// One Commerce Normalizers
export class OneCommerceCustomerNormalizer extends CustomerNormalizer {
	normalize(data: any): NormalizedCustomer {
		return {
			id: data.userId,
			email: data.userEmail,
			isActive: true,
			storeName: undefined,
			createdAt: new Date(data.createdTimestamp),
			updatedAt: new Date(data.lastUpdated),
		};
	}
}

export class OneCommerceProductNormalizer extends ProductNormalizer {
	normalize(data: any): NormalizedProduct {
		return {
			id: data.productId,
			name: data.details.productName,
			description: data.details.productDescription,
			price: data.details.pricing.basePrice,
			stock: 10,
		};
	}
}
