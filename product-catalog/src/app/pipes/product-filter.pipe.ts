import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../models/product.model';

@Pipe({
  name: 'productFilter',
  standalone: true
})
export class ProductFilterPipe implements PipeTransform {
  transform(products: Product[] | null, search: string, category: string): Product[] {
    if (!products) {
      return [];
    }

    const normalizedSearch = (search || '').trim().toLowerCase();
    const normalizedCategory = (category || '').trim().toLowerCase();

    return products.filter(product => {
      const matchesSearch =
        !normalizedSearch ||
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.description.toLowerCase().includes(normalizedSearch);
      const matchesCategory =
        !normalizedCategory ||
        normalizedCategory === 'all' ||
        product.category.toLowerCase() === normalizedCategory;

      return matchesSearch && matchesCategory;
    });
  }
}
