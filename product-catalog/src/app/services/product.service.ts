import { Injectable } from '@angular/core';
import { HttpClient, HttpContext } from '@angular/common/http';
import { Product } from '../models/product.model';
import { Category } from '../models/category.model';
import { ProductEntity } from '../models/product.entity';
import { SKIP_ERROR_TOAST } from '../interceptors/http-error.interceptor';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly productsSubject = new BehaviorSubject<Product[]>([]);
  private readonly products$ = this.productsSubject.asObservable();

  constructor(private http: HttpClient) {}

  loadProducts(): Observable<Product[]> {
    return this.http.get<Product[]>('data/products.json').pipe(
      map(products => products.map(product => this.toProductEntity(product))),
      tap(products => this.productsSubject.next(products)),
      catchError(() => {
        this.productsSubject.next([]);
        return of([]);
      })
    );
  }

  getProducts(): Observable<Product[]> {
    if (this.productsSubject.value.length) {
      return this.products$;
    }

    return this.loadProducts().pipe(map(() => this.productsSubject.value));
  }

  getProductById(id: number): Observable<Product | undefined> {
    return this.getProducts().pipe(map(products => products.find(p => p.id === id)));
  }

  getCategories(): Observable<Category[]> {
    return this.getProducts().pipe(
      map(products => [...new Set(products.map(product => product.category))]),
      map(categories => categories.map((name, index) => ({ id: index + 1, name })))
    );
  }

  addProduct(payload: Omit<Product, 'id'>): Observable<Product> {
    const current = this.productsSubject.value;
    const nextId = current.length ? Math.max(...current.map(product => product.id)) + 1 : 1;
    const newProduct: Product = this.toProductEntity({ ...payload, id: nextId });
    this.productsSubject.next([...current, newProduct]);

    return this.http.post<Product>('http://localhost:3000/products', newProduct).pipe(
      catchError(() => of(newProduct))
    );
  }

  adjustStock(productId: number, delta: number): boolean {
    const currentProducts = this.productsSubject.value;
    const target = currentProducts.find(product => product.id === productId);

    if (!target) {
      return false;
    }

    const nextStock = target.stock + delta;
    if (nextStock < 0) {
      return false;
    }

    const updatedProducts = currentProducts.map(product =>
      product.id === productId ? this.toProductEntity({ ...product, stock: nextStock }) : product
    );

    this.productsSubject.next(updatedProducts);

    this.http
      .patch(`http://localhost:3000/products/${productId}`, { stock: nextStock }, {
        context: new HttpContext().set(SKIP_ERROR_TOAST, true)
      })
      .pipe(catchError(() => of(null)))
      .subscribe();

    return true;
  }

  private toProductEntity(product: Product): ProductEntity {
    return new ProductEntity(
      product.id,
      product.name,
      product.description,
      product.price,
      product.image,
      product.category,
      product.stock,
      product.discountPercent,
      product.releaseDate
    );
  }
}
