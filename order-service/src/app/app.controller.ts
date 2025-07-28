import { Controller, Get, Param } from '@nestjs/common';
import { AppService } from './app.service';
import { ConfigService } from '@my-ecommerce-platform/config';
import { CommerceService } from '@my-ecommerce-platform/commerce-interface';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly configService: ConfigService,
    private readonly commerceService: CommerceService
  ) {}

  @Get('order-info')
  getOrderInfo() {
    const config = this.configService.getStoreConfig();
    return {
      ...this.appService.getOrderInfo(),
      currency: config.currency
    };
  }

  @Get('product/:id')
  getProduct(@Param('id') id: string) {
    const product = this.commerceService.getProduct(id);
    const config = this.configService.getStoreConfig();
    
    if (!product) {
      return { message: 'Product not found' };
    }

    return {
      ...product,
      currency: config.currency
    };
  }

  @Get('products')
  getProducts() {
    const products = this.commerceService.getProducts();
    const config = this.configService.getStoreConfig();
    
    return {
      products,
      currency: config.currency,
      storeName: config.storeName
    };
  }
}
