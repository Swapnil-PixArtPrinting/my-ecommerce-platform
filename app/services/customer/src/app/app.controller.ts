import { Controller, Post, Body, Get } from '@nestjs/common';
import { AppService, RegisterData } from './app.service';
import { ConfigService } from '@my-ecommerce-platform/config';
import { CommerceService } from '@my-ecommerce-platform/commerce-interface';

type RegisterCustomerDto = RegisterData;

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly configService: ConfigService,
    private readonly commerceService: CommerceService
  ) {}

  @Post('register')
  register(@Body() registerData: RegisterCustomerDto) {
    const storeConfig = this.configService.getStoreConfig();
    return this.appService.register({
      ...registerData,
      storeName: registerData.storeName || storeConfig.storeName
    });
  }

  @Get('store-info')
  getStoreInfo() {
    const storeConfig = this.configService.getStoreConfig();
    const products = this.commerceService.getProducts();
    return {
      ...storeConfig,
      productsCount: products.length
    };
  }
}
