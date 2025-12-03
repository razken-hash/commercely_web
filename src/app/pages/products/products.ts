import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  imports: [CommonModule],
  templateUrl: './products.html',
})
export class Products implements OnInit {
  userName = '';
  userEmail = '';
  products: Product[] = [];

  constructor(
    private auth: AuthService,
    private productService: ProductService,
    private router: Router
  ) { }

  ngOnInit() {
    const user = this.auth.getCurrentUser;
    if (!user) {
      this.router.navigate(['/']);
      return;
    }
    this.userName = user.name;
    this.userEmail = user.email;
    this.load();
  }

  load() {
    this.products = this.productService.getProducts(this.userEmail);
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
    this.productService.deleteProduct(this.userEmail, product.id);
    this.load();
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
