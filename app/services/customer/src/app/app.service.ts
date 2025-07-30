import { Injectable } from '@nestjs/common';
import { IsEmail, IsString, MinLength } from 'class-validator';
import { hashPassword, generateToken, sanitizeInput } from '../../../shared/security';
import { validateAndThrow } from '../../../shared/validation';
import { createLogMessage, formatLogMessage } from '../../../shared/logging';
import { ApiResponse, Customer } from '../../../shared/types';

export class RegisterData {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsString()
  storeName?: string;
}

@Injectable()
export class AppService {
  async register(data: RegisterData): Promise<ApiResponse<{ token: string }>> {
    try {
      // Validate input
      await validateAndThrow(data);
      
      // Sanitize store name
      const storeName = data.storeName 
        ? sanitizeInput(data.storeName)
        : undefined;

      // Hash password
      const { hash, salt } = hashPassword(data.password);
      
      // Generate customer data
      const customer: Partial<Customer> = {
        email: data.email,
        passwordHash: hash,
        passwordSalt: salt,
        storeName,
        isActive: true
      };
      
      // In a real app, save to database here
      
      // Generate access token
      const token = generateToken();
      
      // Log the event
      console.log(formatLogMessage(
        createLogMessage('info', `New customer registered: ${data.email}`, 'CustomerRegistration')
      ));

      return ApiResponse.success({ token });
    } catch (error) {
      return ApiResponse.error(error instanceof Error ? error.message : 'Registration failed');
    }
  }
  }
}
