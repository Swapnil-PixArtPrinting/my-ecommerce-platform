import { Controller, Get, Param } from '@nestjs/common';
import { AppService } from './app.service';
import { ConfigService, StoreConfig } from '@comcore/common';
import { CommerceService } from '@comcore/core-commerce';
import { StoreInitializationMiddleware } from './middleware/store-initialization.middleware';
import { ApiResponse } from '@comcore/shared/types';
import { createLogMessage, formatLogMessage } from '@comcore/shared/logging';

@Controller()
export class AppController {
	constructor(
		private readonly appService: AppService,
		private readonly configService: ConfigService,
		private readonly commerceService: CommerceService,
	) {}

	@Get('order-info')
	async getOrderInfo() {
		try {
			const storeConfig = this.configService.getCurrentStore();
			const orderInfo = await this.appService.getOrderInfo();

			console.log(
				formatLogMessage(
					createLogMessage('info', 'Order info fetched successfully', 'OrderInfo'),
				),
			);

			return ApiResponse.success({
				orderInfo: {
					...orderInfo,
					storeId: storeConfig.storeId,
					brandId: storeConfig.brandId,
					region: storeConfig.region,
					currency: storeConfig.config.currency || 'GBP',
				},
			});
		} catch (error) {
			console.error(
				formatLogMessage(
					createLogMessage(
						'error',
						`Error fetching order info: ${error.message}`,
						'OrderInfo',
					),
				),
			);
			return ApiResponse.error(
				error instanceof Error ? error.message : 'Failed to fetch order info',
			);
		}
	}

	@Get('product/:id')
	async getProduct(@Param('id') id: string) {
		try {
			const product = await this.commerceService.getProduct(id);
			const storeConfig = this.configService.getCurrentStore();

			if (!product) {
				return ApiResponse.error('Product not found');
			}

			const storeCurrency = storeConfig.config?.currency || 'GBP';
			return ApiResponse.success({
				product: {
					...product,
					currency: storeCurrency,
					storeId: storeConfig.storeId,
					brandId: storeConfig.brandId,
				},
			});
		} catch (error) {
			console.error(
				formatLogMessage(
					createLogMessage(
						'error',
						`Error fetching product: ${error.message}`,
						'ProductLookup',
					),
				),
			);
			return ApiResponse.error(
				error instanceof Error ? error.message : 'Failed to fetch product',
			);
		}
	}

	@Get('products')
	async getProducts() {
		try {
			const products = await this.commerceService.getProducts();
			const storeConfig = this.configService.getCurrentStore();

			console.log(
				formatLogMessage(
					createLogMessage('info', `Fetched ${products.length} products`, 'ProductList'),
				),
			);

			const storeCurrency = storeConfig.config?.currency || 'GBP';
			return ApiResponse.success({
				products: products.map((p) => ({
					...p,
					currency: storeCurrency,
				})),
				storeInfo: {
					storeId: storeConfig.storeId,
					brandId: storeConfig.brandId,
					region: storeConfig.region,
				},
			});
		} catch (error) {
			console.error(
				formatLogMessage(
					createLogMessage(
						'error',
						`Error fetching products: ${error.message}`,
						'ProductList',
					),
				),
			);
			return ApiResponse.error(
				error instanceof Error ? error.message : 'Failed to fetch products',
			);
		}
	}
}
