export interface Customer {
	id?: string;
	email: string;
	passwordHash?: string;
	passwordSalt?: string;
	storeName?: string;
	isActive: boolean;
	createdAt?: Date;
	updatedAt?: Date;
}

export interface CustomerData {
	email: string;
	passwordHash?: string;
	passwordSalt?: string;
	storeName?: string;
	isActive?: boolean;
}
