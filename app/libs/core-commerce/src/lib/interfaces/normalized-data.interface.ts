export interface NormalizedCustomer {
	id: string;
	email: string;
	isActive: boolean;
	storeName?: string;
	createdAt: Date;
	updatedAt: Date;
}

export interface NormalizedProduct {
	id: string;
	name: string;
	description: string;
	price: number;
	stock: number;
}

export interface DataNormalizer<T, R> {
	normalize(data: T): R;
}
