import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-edit-product',
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-product.html',
})
export class EditProduct implements OnInit {
  editingProduct: Product | null = null;
  user: User | null = null;

  form = { name: '', description: '', price: 0 };
  loading = false;
  errorMessage = '';

  constructor(
    private productService: ProductService,
    private authService: AuthService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) { }

  ngOnInit() {
    this.user = this.authService.getCurrentUser;

    if (!this.user || !this.user.id) {
      this.router.navigate(['/']);
      return;
    }

    const productId = this.activatedRoute.snapshot.paramMap.get('id');
    if (productId) {
      this.loading = true;
      this.productService.getProductById(this.user!.id!, productId).subscribe({
        next: (p) => {
          this.editingProduct = p;
          this.form = {
            name: p.name,
            description: p.description || '',
            price: p.price,
          };
          this.loading = false;
        },
        error: (err) => {
          console.error('Failed to load product:', err);
          this.errorMessage = 'Failed to load product';
          this.loading = false;
        },
      });
    }
  }

  save() {
    if (!this.form.name || !this.form.price) {
      alert('Please fill name and price');
      return;
    }

    const productData: Product = {
      name: this.form.name,
      description: this.form.description,
      price: Number(this.form.price),
    };

    if (this.editingProduct && this.editingProduct.id) {
      // Update existing product
      this.productService
        .updateProduct(this.user!.id!, this.editingProduct.id, productData)
        .subscribe({
          next: () => this.router.navigate(['/products']),
          error: (err) => {
            console.error('Failed to update product:', err);
            alert('Failed to update product');
          },
        });
    } else {
      // Create new product
      console.log('Creating product for user:', this.user);
      console.log('Creating product for user:', productData);
      this.productService.createProduct(this.user!.id!, productData).subscribe({
        next: () => this.router.navigate(['/products']),
        error: (err) => {
          console.error('Failed to create product:', err);
          alert('Failed to create product');
        },
      });
    }
  }

  cancel() {
    this.router.navigate(['/products']);
  }
}
