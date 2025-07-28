import { Injectable } from '@nestjs/common';

export interface RegisterData {
  email: string;
  password: string;
  storeName?: string;
}

@Injectable()
export class AppService {
  register(data: RegisterData): { message: string } {
    return { message: 'Registration successful' };
  }
}
