import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CommerceInterfaceModule } from '@comcore/core-commerce';
import { ConfigModule as CommonConfig } from '@comcore/common';
import commerceConfig from '../config/commerce.config';
import { StoreInitializationMiddleware } from './middleware/store-initialization.middleware';

@Module({
	imports: [
		ConfigModule.forRoot({
			load: [commerceConfig],
			isGlobal: true,
		}),
		CommonConfig,
		CommerceInterfaceModule.forRoot({
			provider: process.env.COMMERCE_PROVIDER || 'commercetools',
			providerConfig: commerceConfig(),
		}),
	],
	controllers: [AppController],
	providers: [AppService],
})
export class AppModule implements NestModule {
	configure(consumer: MiddlewareConsumer) {
		consumer.apply(StoreInitializationMiddleware).forRoutes('*');
	}
}
