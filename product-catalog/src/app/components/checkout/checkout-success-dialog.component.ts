import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-checkout-success-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title class="title">Order Confirmed</h2>
    <mat-dialog-content class="content">
      Your order has been placed successfully. Thank you for shopping with ShopPulse.
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-flat-button color="primary" mat-dialog-close>OK</button>
    </mat-dialog-actions>
  `,
  styles: [
    `
      .title {
        font-weight: 800;
        letter-spacing: -0.01em;
      }

      .content {
        color: #4b5563;
      }
    `
  ]
})
export class CheckoutSuccessDialogComponent {}
