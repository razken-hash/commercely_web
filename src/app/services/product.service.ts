import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ProductService {
  products: any = {};

  getProducts(email: string) {
    return this.products[email] || [];
  }

  addProduct(email: string, product: any) {
    if (!this.products[email]) this.products[email] = [];
    this.products[email].push({ ...product, id: Date.now() });
  }

  updateProduct(email: string, updated: any) {
    this.products[email] = this.getProducts(email).map((p: any) =>
      p.id === updated.id ? updated : p
    );
  }

  deleteProduct(email: string, id: number) {
    this.products[email] = this.getProducts(email).filter((p: any) => p.id !== id);
  }

  getProduct(email: string, id: number) {
    return this.getProducts(email).find((p: any) => p.id === id);
  }
}
