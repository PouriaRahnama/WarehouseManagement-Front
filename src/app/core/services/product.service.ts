import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';
import { ApiResponse } from '../models/api-response.model';
import { PaginationResponse } from '../models/pagination-response.model';
import { GetProducts, Product } from '../models/product.model';
import { HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class ProductService {
  
    constructor(private api:ApiService) { }
    private readonly endpoint = 'Product'; 

    getAllProducts(page: number = 1,
      pageSize: number = 8,
      orderBy: string = '',
      filter: string = ''): Observable<ApiResponse<PaginationResponse<Product>>> {
      return this.api.get<ApiResponse<PaginationResponse<Product>>>(
      `${this.endpoint}/GetAll?Page=${page}&PageSize=${pageSize}&OrderBy=${orderBy}&Filter=${filter}`
      );
    }

    getProducts(
      filter: string = ''): Observable<ApiResponse<PaginationResponse<GetProducts>>> {
      return this.api.get<ApiResponse<PaginationResponse<GetProducts>>>(
      `${this.endpoint}/GetProductNames?Filter=${filter}`
      );
    }

    getByProductId(productId: string): Observable<ApiResponse<Product>> {
      return this.api.get<ApiResponse<Product>>(`${this.endpoint}/GetById?id=${productId}`);
    }

    createProduct(formData: FormData): Observable<ApiResponse<any>> {
      return this.api.post<ApiResponse<any>>(`${this.endpoint}/Create`, formData);
    }

    UpdateProduct(formData: FormData): Observable<ApiResponse<any>> {
      return this.api.post<ApiResponse<any>>(`${this.endpoint}/Update`, formData);
    }

    getAllProductsForSite(page: number = 1,
      pageSize: number = 8,
      orderBy: string = '',
      filter: string = ''): Observable<ApiResponse<PaginationResponse<Product>>> {
      let params = new HttpParams().set('Page', page).set('PageSize', pageSize);
      if (orderBy) {params = params.set('OrderBy', orderBy);}
      if (filter) {params = params.set('Filter', filter);}
      return this.api.get<ApiResponse<PaginationResponse<Product>>>(
        `${this.endpoint}/GetAll`, { params });
    }

    getShopProducts(
      page: number = 1,
      pageSize: number = 8,
      orderBy: string = '',
      filter: string = ''): Observable<ApiResponse<PaginationResponse<Product>>> {

      const queryString =
        `Page=${page}` +
        `&PageSize=${pageSize}` +
        `&OrderBy=${encodeURIComponent(orderBy)}` +
        `&Filter=${encodeURIComponent(filter)}`;

      return this.api.get<ApiResponse<PaginationResponse<Product>>>(
        `${this.endpoint}/GetAll?${queryString}`
      );
    }

}
