import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule],
  templateUrl: './product-detail.html',
})
export class ProductDetail implements OnInit {
  product: Product | undefined;
  userEmail = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private auth: AuthService,
    private productService: ProductService
  ) { }

  ngOnInit() {
    const user = this.auth.getCurrentUser;
    if (!user) {
      this.router.navigate(['/']);
      return;
    }
    this.userEmail = user.email;

    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.router.navigate(['/products']);
      return;
    }
    this.product = this.productService.getProduct(this.userEmail, id);
  }

  edit() {
    if (!this.product) return;
    this.router.navigate(['/edit', this.product.id]);
  }

  delete() {
    if (!this.product) return;
    if (!confirm('Delete this product?')) return;
    this.productService.deleteProduct(this.userEmail, this.product.id);
    this.router.navigate(['/products']);
  }

  back() {
    this.router.navigate(['/products']);
  }
}
