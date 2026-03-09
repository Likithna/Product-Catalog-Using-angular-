import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appStockHighlight]',
  standalone: true
})
export class StockHighlightDirective implements OnChanges {
  @Input() stock = 0;
  @Input() discountPercent = 0;

  constructor(
    private host: ElementRef<HTMLElement>,
    private renderer: Renderer2
  ) {}

  ngOnChanges(): void {
    const element = this.host.nativeElement;
    this.renderer.removeStyle(element, 'outline');
    this.renderer.removeStyle(element, 'opacity');

    if (this.stock <= 0) {
      this.renderer.setStyle(element, 'outline', '2px solid #ef5350');
      this.renderer.setStyle(element, 'opacity', '0.8');
      return;
    }

    if (this.discountPercent > 0) {
      this.renderer.setStyle(element, 'outline', '2px solid #66bb6a');
    }
  }
}
