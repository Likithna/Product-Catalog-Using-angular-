import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Product } from '../../models/product.model';
import { StockHighlightDirective } from '../../directives/stock-highlight.directive';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    CurrencyPipe,
    DatePipe,
    StockHighlightDirective
  ],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  @Output() add = new EventEmitter<Product>();
  isLiked = false;
  cardTransform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';

  onPointerMove(event: MouseEvent): void {
    const target = event.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = (x - centerX) / 22;
    const rotateX = (centerY - y) / 26;

    this.cardTransform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  }

  onPointerLeave(): void {
    this.cardTransform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
  }

  toggleLike(event: MouseEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isLiked = !this.isLiked;
  }

  onAdd(): void {
    if (this.product.stock > 0) {
      this.add.emit(this.product);
    }
  }
}
