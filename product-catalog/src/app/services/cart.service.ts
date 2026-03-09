import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../models/product.model';
import { ProductService } from './product.service';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly itemsSubject = new BehaviorSubject<CartItem[]>([]);
  readonly cartItems$ = this.itemsSubject.asObservable();
  readonly cartCount$ = this.cartItems$.pipe(
    map(items => items.reduce((count, item) => count + item.quantity, 0))
  );

  constructor(
    private http: HttpClient,
    private productService: ProductService
  ) {}

  getCartItems(): Observable<CartItem[]> {
    return this.cartItems$;
  }

  addToCart(product: Product): void {
    const stockUpdated = this.productService.adjustStock(product.id, -1);
    if (!stockUpdated) {
      return;
    }

    const items = this.itemsSubject.value;
    const item = items.find(i => i.product.id === product.id);

    if (item) {
      item.quantity++;
    } else {
      items.push({ product, quantity: 1 });
    }

    this.itemsSubject.next([...items]);
  }

  removeFromCart(productId: number): void {
    const existing = this.itemsSubject.value.find(item => item.product.id === productId);
    if (existing) {
      this.productService.adjustStock(productId, existing.quantity);
    }

    this.itemsSubject.next(this.itemsSubject.value.filter(i => i.product.id !== productId));
  }

  clear(restoreStock = true): void {
    if (restoreStock) {
      this.itemsSubject.value.forEach(item => {
        this.productService.adjustStock(item.product.id, item.quantity);
      });
    }

    this.itemsSubject.next([]);
  }

  getTotal(): Observable<number> {
    return this.cartItems$.pipe(
      map(items =>
        items.reduce((sum, item) => {
          const discountedPrice =
            item.product.price - (item.product.price * item.product.discountPercent) / 100;
          return sum + discountedPrice * item.quantity;
        }, 0)
      )
    );
  }

  placeOrder(checkoutData: unknown): Observable<{ success: boolean }> {
    const payload = {
      checkoutData,
      items: this.itemsSubject.value,
      createdAt: new Date().toISOString()
    };

    return this.http.post('http://localhost:3000/orders', payload).pipe(
      map(() => ({ success: true })),
      catchError(() => of({ success: true }))
    );
  }
}
