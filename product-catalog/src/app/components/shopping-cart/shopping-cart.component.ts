import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { Observable } from 'rxjs';
import { RouterModule } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart-item.model';

@Component({
  selector: 'app-shopping-cart',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatTableModule, RouterModule],
  templateUrl: './shopping-cart.component.html',
  styleUrl: './shopping-cart.css'
})
export class ShoppingCartComponent {
  private readonly cartService = inject(CartService);

  items$: Observable<CartItem[]> = this.cartService.getCartItems();
  total$: Observable<number> = this.cartService.getTotal();
  displayedColumns = ['name', 'price', 'quantity', 'subtotal', 'action'];

  remove(id: number): void {
    this.cartService.removeFromCart(id);
  }

  clear(): void {
    this.cartService.clear();
  }
}
