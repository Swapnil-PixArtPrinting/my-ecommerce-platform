import { Injectable } from '@nestjs/common';

interface OrderInfo {
  orderId: string;
  status: string;
  total: number;
}

@Injectable()
export class AppService {
  getOrderInfo(): OrderInfo {
    return {
      orderId: 'sample-order-id',
      status: 'pending',
      total: 99.99
    };
  }
}
