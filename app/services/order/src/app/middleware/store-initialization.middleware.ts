import { Injectable, NestMiddleware, NotFoundException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { ConfigService } from '@comcore/common';
import { StoreConfig, StoreIdentifier } from '@comcore/common';
import { CommerceService, CommerceProviderType } from '@comcore/core-commerce';

@Injectable()
export class StoreInitializationMiddleware implements NestMiddleware {
	constructor(
		private readonly configService: ConfigService,
		private readonly commerceService: CommerceService,
	) {}

	use(req: Request, res: Response, next: NextFunction) {
		const headers = req.headers;
		const brandId = headers['x-brand-id'] as string;
		const storeId = headers['x-store-id'] as string;
		const region = headers['x-region'] as string;

		if (!brandId || !storeId) {
			throw new NotFoundException('Missing required headers: x-brand-id and x-store-id');
		}

		const storeIdentifier: StoreIdentifier = { brandId, storeId, region };
		this.configService.setCurrentStore(storeIdentifier);

		const { commerceProvider } = this.configService.getCurrentStore();
		this.commerceService.setProvider(
			commerceProvider === 'commerce-tools'
				? CommerceProviderType.COMMERCE_TOOLS
				: CommerceProviderType.ONE_COMMERCE,
		);

		next();
	}
}
