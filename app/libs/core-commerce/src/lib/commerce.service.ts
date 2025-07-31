import { Injectable } from '@nestjs/common';
import { Product, CreateProductDto } from './interfaces/product.interface';
import { Customer } from './interfaces/customer.interface';
import { CommerceProviderType } from './interfaces/commerce-provider.interface';
import { CommerceProviderFactory, ProviderConfig } from './factory/commerce-provider.factory';

@Injectable()
export class CommerceService {
	private providerConfig!: ProviderConfig;

	constructor() {
		this.setProvider(CommerceProviderType.COMMERCE_TOOLS);
	}

	setProvider(type: CommerceProviderType): void {
		this.providerConfig = CommerceProviderFactory.createProvider(type);
	}

	static registerProvider(type: CommerceProviderType, factory: () => ProviderConfig): void {
		CommerceProviderFactory.registerProvider(type, factory);
	}

	async getProducts(): Promise<Product[]> {
		try {
			const products = await this.providerConfig.provider.getProducts();
			return products.map((p) => this.providerConfig.productNormalizer.normalize(p));
		} catch (error) {
			return [];
		}
	}

	async getProduct(id: string): Promise<Product | undefined> {
		try {
			const product = await this.providerConfig.provider.getProduct(id);
			return this.providerConfig.productNormalizer.normalize(product);
		} catch (error) {
			return undefined;
		}
	}

	async createProduct(dto: CreateProductDto): Promise<Product> {
		const product = await this.providerConfig.provider.createProduct(dto);
		return this.providerConfig.productNormalizer.normalize(product);
	}

	async saveCustomer(customerData: Partial<Customer>): Promise<Customer> {
		const savedCustomer = await this.providerConfig.provider.saveCustomer(customerData);
		return this.providerConfig.customerNormalizer.normalize(savedCustomer);
	}

	async getCustomerByEmail(email: string): Promise<Customer | undefined> {
		try {
			const customer = await this.providerConfig.provider.getCustomerByEmail(email);
			return this.providerConfig.customerNormalizer.normalize(customer);
		} catch (error) {
			return undefined;
		}
	}

	async getCustomerById(id: string): Promise<Customer | undefined> {
		try {
			const customer = await this.providerConfig.provider.getCustomerById(id);
			return this.providerConfig.customerNormalizer.normalize(customer);
		} catch (error) {
			return undefined;
		}
	}
}
