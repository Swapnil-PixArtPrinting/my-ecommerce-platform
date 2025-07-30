import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CommerceInterfaceModule } from '@my-ecommerce-platform/commerce-interface';
import { ConfigModule } from '@my-ecommerce-platform/config';

@Module({
  imports: [CommerceInterfaceModule, ConfigModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
