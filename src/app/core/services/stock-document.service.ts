
import { ApiService } from './api.service';
import { Observable } from 'rxjs';
import { ApiResponse } from '../models/api-response.model';
import { PaginationResponse } from '../models/pagination-response.model';
import { Injectable } from '@angular/core';
import { CreateStockDocument } from '../models/create-stock-document.model';
import { ConfirmStockDocument } from '../models/confirm-stock-document.model';
import { StockDocument } from '../models/stock-document.model';
import { ProductLedgerReport } from '../models/product-ledger-report.model';

@Injectable({
  providedIn: 'root'
})

export class StockDocumentService {

  constructor(private api:ApiService) {}
  private readonly endpoint = 'StockDocument'; 

  createInStockDocument(createInStockDocument: CreateStockDocument): Observable<ApiResponse<string>> {
    return this.api.post<ApiResponse<string>>(`${this.endpoint}/CreateIn`, createInStockDocument);
  }

  createOutStockDocument(createInStockDocument: CreateStockDocument): Observable<ApiResponse<string>> {
    return this.api.post<ApiResponse<string>>(`${this.endpoint}/CreateOut`, createInStockDocument);
  }

  createTransferStockDocument(createInStockDocument: CreateStockDocument): Observable<ApiResponse<string>> {
    return this.api.post<ApiResponse<string>>(`${this.endpoint}/CreateTransfer`, createInStockDocument);
  }

  confirmStockDocument(confirmStockDocument: ConfirmStockDocument): Observable<ApiResponse<boolean>> {
    return this.api.post<ApiResponse<boolean>>(`${this.endpoint}/Confirm`, confirmStockDocument);
  }

  getAllStockDocuments(page: number = 1,
      pageSize: number = 8,
      orderBy: string = '',
      filter: string = ''): Observable<ApiResponse<PaginationResponse<StockDocument>>> {
      return this.api.get<ApiResponse<PaginationResponse<StockDocument>>>(
      `${this.endpoint}/GetAll?Page=${page}&PageSize=${pageSize}&OrderBy=${orderBy}&Filter=${filter}`
      );
    }

  getProductLedgerReport(ProductId: string,WarehouseId:string): Observable<ApiResponse<PaginationResponse<ProductLedgerReport>>> {
      return this.api.get<ApiResponse<PaginationResponse<ProductLedgerReport>>>(
      `${this.endpoint}/GetProductLedgerReport?ProductId=${ProductId}&WarehouseId=${WarehouseId}`
      );
    }


}
