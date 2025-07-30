import { Injectable } from '@nestjs/common';
import { Product, CreateProductDto } from './interfaces/product.interface';

@Injectable()
export class CommerceService {
  private products: Product[] = [
    {
      id: '1',
      name: 'Sample Product',
      price: 99.99,
      description: 'A sample product',
      stock: 10
    }
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProduct(id: string): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  createProduct(dto: CreateProductDto): Product {
    const newProduct: Product = {
      id: Date.now().toString(),
      ...dto
    };
    this.products.push(newProduct);
    return newProduct;
  }
}
