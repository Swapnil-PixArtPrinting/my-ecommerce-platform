import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { AppService } from './app.service';
import { RegisterData } from './interfaces';
import { ConfigService } from '@comcore/common';
import { CommerceService } from '@comcore/core-commerce';
import { S3Service, DynamoDBService } from '@comcore/aws-kit';

type RegisterCustomerDto = RegisterData;

@Controller()
export class AppController {
	constructor(
		private readonly appService: AppService,
		private readonly configService: ConfigService,
		private readonly commerceService: CommerceService,
		private readonly s3Service: S3Service,
		private readonly dynamoDBService: DynamoDBService,
	) {}

	@Post('register')
	async register(@Body() registerData: RegisterCustomerDto) {
		const storeConfig = this.configService.getStoreConfig();
		const result = await this.appService.register({
			...registerData,
		});

		// Store customer data in DynamoDB
		await this.dynamoDBService.putItem('customers', {
			id: { S: registerData.userId },
			email: { S: registerData.email },
			createdAt: { S: new Date().toISOString() },
			store: { S: storeConfig.storeName },
		});

		return result;
	}

	@Post('customers/:id/documents')
	async uploadCustomerDocument(
		@Param('id') customerId: string,
		@Body() { document, type }: { document: Buffer; type: string },
	) {
		const key = `customers/${customerId}/documents/${type}-${Date.now()}.pdf`;
		await this.s3Service.uploadFile('customer-documents', key, document, {
			customerId,
			documentType: type,
		});

		// Store document reference in DynamoDB
		await this.dynamoDBService.updateItem(
			'customers',
			{ id: { S: customerId } },
			'SET documents = list_append(if_not_exists(documents, :empty_list), :new_doc)',
			{
				':empty_list': { L: [] },
				':new_doc': { L: [{ M: { key: { S: key }, type: { S: type } } }] },
			},
		);

		return { key };
	}

	@Get('customers/:id/documents')
	async getCustomerDocuments(@Param('id') customerId: string) {
		const result = await this.dynamoDBService.getItem('customers', {
			id: { S: customerId },
		});

		if (!result?.documents?.L) {
			return { documents: [] };
		}

		return {
			documents: result.documents.L.map((doc: any) => ({
				key: doc.M.key.S,
				type: doc.M.type.S,
			})),
		};
	}

	@Get('store-info')
	getStoreInfo() {
		const storeConfig = this.configService.getStoreConfig();
		const products = this.commerceService.getProducts();
		return {
			...storeConfig,
			productsCount: products.length,
		};
	}
}
