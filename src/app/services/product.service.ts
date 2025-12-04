import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = 'http://localhost:8080/api/v1/users'; // Base URL

  constructor(private http: HttpClient) { }

  // GET all products for a user
  getAllProducts(userId: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/${userId}/products`);
  }

  // GET a product by ID for a user
  getProductById(userId: string, productId: string): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${userId}/products/${productId}`);
  }

  // CREATE a product for a user
  createProduct(userId: string, product: Product): Observable<Product> {
    return this.http.post<Product>(`${this.apiUrl}/${userId}/products`, product);
  }

  // UPDATE a product for a user
  updateProduct(userId: string, productId: string, product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/${userId}/products/${productId}`, product);
  }

  // DELETE a product for a user
  deleteProduct(userId: string, productId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${userId}/products/${productId}`);
  }
}
