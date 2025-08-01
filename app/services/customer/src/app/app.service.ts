import { Injectable } from '@nestjs/common';
import { IsEmail, IsString, MinLength, IsOptional } from 'class-validator';
import { hashPassword, generateToken, sanitizeInput } from '@comcore/shared/security';
import { validateAndThrow } from '@comcore/shared/validation';
import { createLogMessage, formatLogMessage } from '@comcore/shared/logging';
import { ApiResponse } from '@comcore/shared/types';
import type { Customer } from '@comcore/core-commerce';
import { CommerceService } from '@comcore/core-commerce';

export class RegisterData {
	@IsEmail()
	email: string;

	@IsString()
	@MinLength(8)
	password: string;

	@IsOptional()
	@IsString()
	storeName?: string;
}

@Injectable()
export class AppService {
	constructor(private readonly commerceService: CommerceService) {}

	async register(rawData: Partial<RegisterData>): Promise<ApiResponse<{ token: string }>> {
		try {
			// Create RegisterData instance for validation
			const data = new RegisterData();
			data.email = rawData.email;
			data.password = rawData.password;
			if (rawData.storeName) {
				data.storeName = rawData.storeName;
			}
			// Validate input
			await validateAndThrow(data);

			// Sanitize store name
			const storeName = data.storeName ? sanitizeInput(data.storeName) : undefined;

			// Hash password
			const { hash, salt } = hashPassword(data.password);

			// Generate customer data and save using commerce service
			const customerData: Partial<Customer> = {
				email: data.email,
				passwordHash: hash,
				passwordSalt: salt,
				storeName,
				isActive: true,
			};

			// Save customer using commerce service
			await this.commerceService.saveCustomer(customerData);

			// Generate access token
			const token = generateToken();

			// Log the event
			console.log(
				formatLogMessage(
					createLogMessage(
						'info',
						`New customer registered: ${data.email}`,
						'CustomerRegistration',
					),
				),
			);

			return ApiResponse.success({ token });
		} catch (error) {
			return ApiResponse.error(
				error instanceof Error ? error.message : 'Registration failed',
			);
		}
	}
}
