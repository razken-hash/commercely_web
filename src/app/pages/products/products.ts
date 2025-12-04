import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ProductService } from '../../services/product.service';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-products',
  imports: [CommonModule],
  templateUrl: './products.html',
})
export class Products implements OnInit {
  user: User | null = null;
  products: Product[] = [];
  loading = false;
  errorMessage = '';

  constructor(
    private auth: AuthService,
    private productService: ProductService,
    private router: Router
  ) { }

  ngOnInit() {
    this.user = this.auth.getCurrentUser;

    if (!this.user || !this.user.id) {
      this.router.navigate(['/']);
      return;
    }

    this.load();
  }


  load() {
    if (!this.user?.id) return;

    this.loading = true;

    this.productService.getAllProducts(this.user.id).subscribe({
      next: (products) => {
        this.products = products;
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load products:', err);
        this.errorMessage = 'Failed to load products';
        this.loading = false;
      },
    });
  }

  addProduct() {
    this.router.navigate(['/edit']);
  }

  edit(product: Product) {
    this.router.navigate(['/edit', product.id]);
  }

  view(product: Product) {
    this.router.navigate(['/product', product.id]);
  }

  deleteProduct(product: Product) {
    if (!confirm('Delete this product?')) return;
    if (!this.user!.id! || !product.id) return;

    this.productService.deleteProduct(this.user!.id!, product.id!).subscribe({
      next: () => this.load(),
      error: (err) => {
        console.error('Failed to delete product:', err);
        alert('Failed to delete product');
      },
    });
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
