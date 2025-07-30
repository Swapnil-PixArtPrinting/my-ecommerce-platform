import { Module } from '@nestjs/common';
import { CommerceService } from './commerce.service';

@Module({
  controllers: [],
  providers: [CommerceService],
  exports: [CommerceService],
})
export class CommerceInterfaceModule {}
