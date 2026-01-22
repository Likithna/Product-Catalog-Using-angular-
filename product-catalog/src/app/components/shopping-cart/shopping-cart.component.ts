import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart-item.model';

@Component({
  selector: 'app-shopping-cart',
  standalone: true,
  imports: [CommonModule, MatButtonModule],
  templateUrl: './shopping-cart.component.html',
  styleUrl: './shopping-cart.css'
})
export class ShoppingCartComponent {

  constructor(public cartService: CartService) {}

  get items(): CartItem[] {
    return this.cartService.getCartItems();
  }

  remove(id: number) {
    this.cartService.removeFromCart(id);
  }
}
