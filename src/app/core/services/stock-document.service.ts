
import { ApiService } from './api.service';
import { Observable } from 'rxjs';
import { ApiResponse } from '../models/api-response.model';
import { PaginationResponse } from '../models/pagination-response.model';
import { GetProducts, Product } from '../models/product.model';
import { HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CreateInStockDocument } from '../models/create-InStockDocument.model';
import { StockDocument } from '../models/StockDocument.model';

@Injectable({
  providedIn: 'root'
})
export class StockDocumentService {

  constructor(private api:ApiService) { }
  private readonly endpoint = 'StockDocument'; 


  createInStockDocument(createInStockDocument: CreateInStockDocument): Observable<ApiResponse<string>> {
    return this.api.post<ApiResponse<string>>(`${this.endpoint}/CreateIn`, createInStockDocument);
  }

  createOutStockDocument(createInStockDocument: CreateInStockDocument): Observable<ApiResponse<string>> {
    return this.api.post<ApiResponse<string>>(`${this.endpoint}/CreateOut`, createInStockDocument);
  }

  createTransferStockDocument(createInStockDocument: CreateInStockDocument): Observable<ApiResponse<string>> {
    return this.api.post<ApiResponse<string>>(`${this.endpoint}/CreateTransfer`, createInStockDocument);
  }

  getAllStockDocuments(page: number = 1,
      pageSize: number = 8,
      orderBy: string = '',
      filter: string = ''): Observable<ApiResponse<PaginationResponse<StockDocument>>> {
      return this.api.get<ApiResponse<PaginationResponse<StockDocument>>>(
      `${this.endpoint}/GetAll?Page=${page}&PageSize=${pageSize}&OrderBy=${orderBy}&Filter=${filter}`
      );
    }



}
