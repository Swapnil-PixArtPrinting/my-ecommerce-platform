import { Controller, Post, Body, Get, Param, Headers } from '@nestjs/common';
import { AppService } from './app.service';
import { RegisterData } from './interfaces';
import { ConfigService, StoreIdentifier } from '@comcore/common';
import { CommerceService, CommerceProviderType } from '@comcore/core-commerce';
import { ApiResponse } from '@comcore/shared/types';
import { createLogMessage, formatLogMessage } from '@comcore/shared/logging';

type RegisterCustomerDto = RegisterData;

@Controller()
export class AppController {
	constructor(
		private readonly appService: AppService,
		private readonly configService: ConfigService,
		private readonly commerceService: CommerceService,
	) {}

	@Get('health')
	async health() {
		return {
			status: 'ok',
			service: 'customer-service',
			timestamp: new Date().toISOString(),
			uptime: process.uptime(),
		};
	}

	@Post('customers/register')
	async register(@Body() registerData: RegisterCustomerDto) {
		const result = await this.appService.register({
			...registerData,
		});
		return result;
	}

	@Get('email/:email')
	async getCustomerByEmail(@Param('email') email: string) {
		try {
			const customer = await this.commerceService.getCustomerByEmail(email);
			if (!customer) {
				return ApiResponse.error(`Customer with email ${email} not found`);
			}

			// Log the event
			console.log(
				formatLogMessage(
					createLogMessage(
						'info',
						`Customer fetched by email: ${email}`,
						'CustomerLookup',
					),
				),
			);

			return ApiResponse.success({ customer });
		} catch (error) {
			console.error(
				formatLogMessage(
					createLogMessage(
						'error',
						`Error fetching customer by email: ${error.message}`,
						'CustomerLookup',
					),
				),
			);
			return ApiResponse.error(
				error instanceof Error ? error.message : 'Customer lookup failed',
			);
		}
	}

	@Get(':id')
	async getCustomerById(@Param('id') id: string) {
		try {
			const customer = await this.commerceService.getCustomerById(id);
			if (!customer) {
				return ApiResponse.error(`Customer with id ${id} not found`);
			}

			// Log the event
			console.log(
				formatLogMessage(
					createLogMessage('info', `Customer fetched by id: ${id}`, 'CustomerLookup'),
				),
			);

			return ApiResponse.success({ customer });
		} catch (error) {
			console.error(
				formatLogMessage(
					createLogMessage(
						'error',
						`Error fetching customer by id: ${error.message}`,
						'CustomerLookup',
					),
				),
			);
			return ApiResponse.error(
				error instanceof Error ? error.message : 'Customer lookup failed',
			);
		}
	}
}
