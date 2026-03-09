import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-admin-product',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './admin-product.component.html',
  styleUrl: './admin-product.component.css'
})
export class AdminProductComponent {
  model: Omit<Product, 'id'> = {
    name: '',
    description: '',
    price: 1,
    image: '',
    category: '',
    stock: 1,
    discountPercent: 0,
    releaseDate: new Date().toISOString().split('T')[0]
  };

  constructor(
    private productService: ProductService,
    private snackBar: MatSnackBar
  ) {}

  submit(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    this.productService.addProduct(this.model).subscribe(() => {
      this.snackBar.open('Product added', 'OK', { duration: 2500 });
      form.resetForm({
        name: '',
        description: '',
        price: 1,
        image: '',
        category: '',
        stock: 1,
        discountPercent: 0,
        releaseDate: new Date().toISOString().split('T')[0]
      });
    });
  }
}
