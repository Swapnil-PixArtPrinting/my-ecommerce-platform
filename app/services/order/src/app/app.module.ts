import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CommerceInterfaceModule } from '@comcore/core-commerce';
import { ConfigModule } from '@comcore/common';
import { AwsKitModule } from '@comcore/aws-kit';
import { StoreInitializationMiddleware } from './middleware/store-initialization.middleware';

@Module({
	imports: [CommerceInterfaceModule, ConfigModule, AwsKitModule],
	controllers: [AppController],
	providers: [AppService],
})
export class AppModule implements NestModule {
	configure(consumer: MiddlewareConsumer) {
		consumer.apply(StoreInitializationMiddleware).forRoutes('*');
	}
}
