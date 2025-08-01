import { DynamicModule, Module } from '@nestjs/common';
import { CommerceService } from './commerce.service';

export interface CommerceInterfaceModuleOptions {
	provider: string;
	providerConfig: any;
}

@Module({
	controllers: [],
	providers: [CommerceService],
	exports: [CommerceService],
})
export class CommerceInterfaceModule {
	static forRoot(options: CommerceInterfaceModuleOptions): DynamicModule {
		return {
			module: CommerceInterfaceModule,
			providers: [
				{
					provide: 'COMMERCE_CONFIG',
					useValue: options,
				},
				CommerceService,
			],
			exports: [CommerceService],
		};
	}
}
