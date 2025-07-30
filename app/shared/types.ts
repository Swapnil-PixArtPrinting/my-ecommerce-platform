export interface BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Product extends BaseEntity {
  name: string;
  description: string;
  price: number;
  stock: number;
  categoryId?: string;
}

export interface Customer extends BaseEntity {
  email: string;
  passwordHash: string;
  passwordSalt: string;
  storeName?: string;
  isActive: boolean;
}

export interface Order extends BaseEntity {
  customerId: string;
  products: {
    productId: string;
    quantity: number;
    priceAtOrder: number;
  }[];
  status: OrderStatus;
  total: number;
}

export enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED'
}

export class ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: string;

  constructor(success: boolean, data?: T, error?: string) {
    this.success = success;
    this.data = data;
    this.error = error;
    this.timestamp = new Date().toISOString();
  }

  static success<T>(data: T): ApiResponse<T> {
    return new ApiResponse(true, data);
  }

  static error<T>(error: string): ApiResponse<T> {
    return new ApiResponse(false, undefined, error);
  }
}
