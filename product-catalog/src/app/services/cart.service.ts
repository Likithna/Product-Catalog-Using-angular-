import { Injectable } from '@angular/core';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private items: CartItem[] = [];

  getCartItems(): CartItem[] {
    return this.items;
  }

  addToCart(product: Product) {
    const item = this.items.find(i => i.product.id === product.id);
    if (item) {
      item.quantity++;
    } else {
      this.items.push({ product, quantity: 1 });
    }
  }

  removeFromCart(productId: number) {
    this.items = this.items.filter(i => i.product.id !== productId);
  }

  getTotal(): number {
  return this.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
}

}
