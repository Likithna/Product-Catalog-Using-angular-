import { BaseEntity } from './base-entity.model';
import { Product } from './product.model';

export class ProductEntity extends BaseEntity implements Product {
  constructor(
    id: number,
    public name: string,
    public description: string,
    public price: number,
    public image: string,
    public category: string,
    public stock: number,
    public discountPercent: number,
    public releaseDate: string
  ) {
    super(id);
  }
}
