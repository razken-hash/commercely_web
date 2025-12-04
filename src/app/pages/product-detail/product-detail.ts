import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ProductService } from '../../services/product.service';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule],
  templateUrl: './product-detail.html',
})
export class ProductDetail implements OnInit {
  product: Product | undefined;
  user: User | null = null;
  loading = false;
  errorMessage = '';

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private authService: AuthService,
    private productService: ProductService
  ) { }

  ngOnInit() {
    this.user = this.authService.getCurrentUser;
    if (!this.user) {
      this.router.navigate(['/']);
      return;
    }

    const productId = this.activatedRoute.snapshot.paramMap.get('id');
    if (!productId) {
      this.router.navigate(['/products']);
      return;
    }

    this.loadProduct(productId);
  }

  private loadProduct(productId: string) {
    this.loading = true;
    this.productService.getProductById(this.user!.id!, productId).subscribe({
      next: (p) => {
        this.product = p;
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load product:', err);
        this.errorMessage = 'Failed to load product';
        this.loading = false;
      },
    });
  }

  edit() {
    if (!this.product?.id) return;
    this.router.navigate(['/edit', this.product.id]);
  }

  delete() {
    if (!this.product?.id) return;
    if (!confirm('Delete this product?')) return;

    this.productService.deleteProduct(this.user!.id!, this.product.id).subscribe({
      next: () => this.router.navigate(['/products']),
      error: (err) => {
        console.error('Failed to delete product:', err);
        alert('Failed to delete product');
      },
    });
  }

  back() {
    this.router.navigate(['/products']);
  }
}
