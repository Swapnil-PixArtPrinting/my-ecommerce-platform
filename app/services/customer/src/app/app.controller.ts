import { Controller, Post, Body, Get, Param, NotFoundException, Headers } from '@nestjs/common';
import { AppService } from './app.service';
import { RegisterData } from './interfaces';
import { ConfigService, StoreIdentifier } from '@comcore/common';
import { CommerceService, CommerceProviderType } from '@comcore/core-commerce';

type RegisterCustomerDto = RegisterData;

@Controller('customers')
export class AppController {
	constructor(
		private readonly appService: AppService,
		private readonly configService: ConfigService,
		private readonly commerceService: CommerceService,
	) {}

	@Post('register')
	async register(@Body() registerData: RegisterCustomerDto) {
		const result = await this.appService.register({
			...registerData,
		});
		return result;
	}

	@Post(':id/documents')
	async uploadCustomerDocument(
		@Param('id') customerId: string,
		@Body() { document, type }: { document: Buffer; type: string },
	) {
		// Verify customer exists before attempting document upload
		const customer = await this.commerceService.getCustomerById(customerId);
		if (!customer) {
			throw new NotFoundException(`Customer with id ${customerId} not found`);
		}
		// TODO: Implement document storage when AWS is configured
		return { message: 'Document upload will be implemented when AWS is configured' };
	}

	@Get(':id/documents')
	async getCustomerDocuments(@Param('id') customerId: string) {
		// Verify customer exists before attempting to fetch documents
		const customer = await this.commerceService.getCustomerById(customerId);
		if (!customer) {
			throw new NotFoundException(`Customer with id ${customerId} not found`);
		}
		// TODO: Implement document retrieval when AWS is configured
		return { documents: [] };
	}

	@Get('email/:email')
	async getCustomerByEmail(@Param('email') email: string) {
		const customer = await this.commerceService.getCustomerByEmail(email);
		if (!customer) {
			throw new NotFoundException(`Customer with email ${email} not found`);
		}
		return customer;
	}

	@Get(':id')
	async getCustomerById(@Param('id') id: string) {
		const customer = await this.commerceService.getCustomerById(id);
		if (!customer) {
			throw new NotFoundException(`Customer with id ${id} not found`);
		}
		return customer;
	}

	@Get('store/info')
	async getStoreInfo() {
		const storeConfig = this.configService.getCurrentStore();
		const products = await this.commerceService.getProducts();
		return {
			...storeConfig,
			productsCount: products.length,
		};
	}
}
