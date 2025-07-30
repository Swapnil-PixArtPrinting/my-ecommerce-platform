import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CommerceInterfaceModule } from '@comcore/core-commerce';
import { ConfigModule } from '@comcore/common';
import { AwsKitModule } from '@comcore/aws-kit';

@Module({
	imports: [CommerceInterfaceModule, ConfigModule, AwsKitModule],
	controllers: [AppController],
	providers: [AppService],
})
export class AppModule {}
