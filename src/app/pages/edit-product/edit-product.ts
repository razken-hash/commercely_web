import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { AuthService } from '../../services/auth.service';
import { Product } from '../../models/product.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-product',
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-product.html',
})
export class EditProduct implements OnInit {
  editingProduct: Product | null = null;
  form = { name: '', description: '', price: '' };
  userEmail = '';

  constructor(
    private productService: ProductService,
    private auth: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    const user = this.auth.getCurrentUser;
    if (!user) {
      this.router.navigate(['/']);
      return;
    }
    this.userEmail = user.email;

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = Number(idParam);
      const p = this.productService.getProduct(this.userEmail, id);
      if (p) {
        this.editingProduct = p;
        this.form = { name: p.name, description: p.description || '', price: String(p.price) };
      }
    }
  }

  save() {
    if (!this.form.name || !this.form.price) {
      alert('Please fill name and price');
      return;
    }

    if (this.editingProduct) {
      const updated: Product = { id: this.editingProduct.id, name: this.form.name, description: this.form.description, price: Number(this.form.price) };
      this.productService.updateProduct(this.userEmail, updated);
    } else {
      this.productService.addProduct(this.userEmail, { name: this.form.name, description: this.form.description, price: this.form.price });
    }

    this.router.navigate(['/products']);
  }

  cancel() {
    this.router.navigate(['/products']);
  }
}
