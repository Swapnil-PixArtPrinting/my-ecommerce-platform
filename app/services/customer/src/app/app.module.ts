import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CommerceInterfaceModule } from '@comcore/core-commerce';
import { CommonConfigModule } from '@comcore/common';
import commerceConfig from '../config/commerce.config';
import { StoreInitializationMiddleware } from './middleware/store-initialization.middleware';

@Module({
	imports: [
		ConfigModule.forRoot({
			load: [commerceConfig],
			isGlobal: true,
		}),
		CommerceInterfaceModule.forRootAsync({
			useFactory: (config) => ({
				provider: config.provider,
				providerConfig: config.config[config.provider],
			}),
			inject: ['commerce'],
		}),
		CommonConfigModule,
	],
	controllers: [AppController],
	providers: [AppService],
})
export class AppModule implements NestModule {
	configure(consumer: MiddlewareConsumer) {
		consumer.apply(StoreInitializationMiddleware).forRoutes('*');
	}
}
