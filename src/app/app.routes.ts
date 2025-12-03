import { Routes } from '@angular/router';

import { Auth } from './pages/auth/auth';
import { Products } from './pages/products/products';
import { EditProduct } from './pages/edit-product/edit-product';
import { ProductDetail } from './pages/product-detail/product-detail';

export const routes: Routes = [
    { path: '', component: Auth },
    { path: 'products', component: Products },
    { path: 'product/:id', component: ProductDetail },
    { path: 'edit', component: EditProduct },
    { path: 'edit/:id', component: EditProduct },
    { path: '**', redirectTo: '' }
];
