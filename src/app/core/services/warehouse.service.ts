import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';
import { ApiResponse } from '../models/api-response.model';
import { PaginationResponse } from '../models/pagination-response.model';
import { GetWarehouses, Warehouse } from '../models/warehouse.model';
import { CreateWarehouse } from '../models/create-warehouse.model';
import { UpdateWarehouse } from '../models/update-warehouse.model';
import { stockReports } from '../models/stock-reports.model';

@Injectable({
  providedIn: 'root'
})

export class WarehouseService {

  constructor(private api:ApiService) {}
    private readonly endpoint = 'Warehouse'; 

    getAllWarehouses(page: number = 1,
      pageSize: number = 8,
      orderBy: string = '',
      filter: string = ''): Observable<ApiResponse<PaginationResponse<Warehouse>>> {
      return this.api.get<ApiResponse<PaginationResponse<Warehouse>>>(
      `${this.endpoint}/GetAll?Page=${page}&PageSize=${pageSize}&OrderBy=${orderBy}&Filter=${filter}`
      );
    }

    getWarehouses(
      filter: string = ''): Observable<ApiResponse<PaginationResponse<GetWarehouses>>> {
      return this.api.get<ApiResponse<PaginationResponse<GetWarehouses>>>(
      `${this.endpoint}/GetWarehouseNames?Filter=${filter}`
      );
    }

    getByWarehouseId(warehouseId: string): Observable<ApiResponse<Warehouse>> {
      return this.api.get<ApiResponse<Warehouse>>(`${this.endpoint}/GetById?id=${warehouseId}`);
    }

    createWarehouse(createWarehouse: CreateWarehouse): Observable<ApiResponse<string>> {
      return this.api.post<ApiResponse<string>>(`${this.endpoint}/Create`, createWarehouse);
    }

    UpdateWarehouse(updateWarehouse: UpdateWarehouse): Observable<ApiResponse<boolean>> {
      return this.api.post<ApiResponse<boolean>>(`${this.endpoint}/Update`, updateWarehouse);
    }

    getStockReports(page: number = 1,
      pageSize: number = 8,
      orderBy: string = '',
      filter: string = ''): Observable<ApiResponse<PaginationResponse<stockReports>>> {
      return this.api.get<ApiResponse<PaginationResponse<stockReports>>>(
      `${this.endpoint}/GetStockReports?Page=${page}&PageSize=${pageSize}&OrderBy=${orderBy}&Filter=${filter}`
      );
    }

}
