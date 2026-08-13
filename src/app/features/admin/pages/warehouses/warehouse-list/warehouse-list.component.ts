import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, finalize } from 'rxjs';
import { PaginationComponent } from "../../../../../shared/components/pagination/pagination.component";
import { JalaliDatePipe } from "../../../../../shared/pipes/jalali-date.pipe";
import { ModalComponent } from "../../../../../shared/components/modal/modal.component";
import { RouterLink } from '@angular/router';
import { Warehouse } from '../../../../../core/models/warehouse.model';
import { WarehouseService } from '../../../../../core/services/warehouse.service';
import { stockReports } from '../../../../../core/models/stock-reports.model';
import { CommonModule } from '@angular/common';
import { UnitOfMeasurePipe } from "../../../../../shared/pipes/unit-of-measure.pipe";
import { StockDocumentService } from '../../../../../core/services/stock-document.service';
import { ProductLedgerReport } from '../../../../../core/models/product-ledger-report.model';
import { StockDocumentTypePipe } from "../../../../../shared/pipes/stock-document-type.pipe";

@Component({
  selector: 'app-warehouse-list',
  standalone: true,
  imports: [PaginationComponent, JalaliDatePipe, ReactiveFormsModule, CommonModule,
    ModalComponent, RouterLink, UnitOfMeasurePipe, StockDocumentTypePipe],
  templateUrl: './warehouse-list.component.html',
  styleUrl: './warehouse-list.component.css'
})

export class WarehouseListComponent implements OnInit {

  searchForm!: FormGroup;
  baseUrl!: string;

  productLedgerReport = signal<ProductLedgerReport[] | null>(null);
  stockReports = signal<stockReports | null>(null);
  selectedWarehouse = signal<Warehouse | null>(null);
  warehouses = signal<Warehouse[]>([]);
  loading = signal(false);
  totalCount = signal(0);
  totalPages = signal(0);
  page = signal(1);
  pageSize = signal(5);

  constructor(
    private fb: FormBuilder,
    private warehouseService: WarehouseService,
    private stockDocumentService: StockDocumentService
  ) {}

  ngOnInit(): void { 
    this.searchForm = this.fb.group({
      name: [''],
      code: [''],
      location: [''],
    });

    this.loadWarehouses();
    this.searchForm.valueChanges.pipe(debounceTime(500)).subscribe(() => {
      this.page.set(1);
      this.loadWarehouses();
    });
  }
  
  loadWarehouses(): void {
    this.loading.set(true);

    const name = this.searchForm.get('name')?.value?.trim();
    const location = this.searchForm.get('location')?.value?.trim();
    const code = this.searchForm.get('code')?.value?.trim();
    let filters: string[] = [];

    if (name) {filters.push(`name=*${name}`);}
    if (location) {filters.push(`location=*${location}`);}
    if (code) {filters.push(`code=*${code}`);}
    const filter = filters.join(',');

    this.warehouseService
      .getAllWarehouses(this.page(), this.pageSize(), '', filter)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          if (response.success) {
            this.warehouses.set(response.data.items);
            this.totalCount.set(response.data.totalCount);
            this.totalPages.set(response.data.totalPages);
          }
        },
        error: (error) => {},
      });
  }

  changePage(newPage: number): void {
    this.page.set(newPage);
    this.loadWarehouses();
  }

  clearFilters(): void {
    this.searchForm.reset();
  }

  openDetails(warehouse: Warehouse) {
    this.selectedWarehouse.set(warehouse);
  }

  closeModal() {
    this.selectedWarehouse.set(null);
  }

  closeStockReportsModal() {
    this.stockReports.set(null);
  }

  openStockReports(warehouseId: string): void{
    let filters: string[] = [];
    filters.push(`warehouseId=${warehouseId}`); 
    const filter = filters.join(',');

    this.warehouseService
      .getStockReports(1, 1, '', filter)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          if (response.success) {
            this.stockReports.set(response.data.items[0]);
          }
        },
        error: (error) => {},
      });
  }

  openProductLedgerReport(productId:string,warehouseId: string): void{
    let filters: string[] = [];
    filters.push(`warehouseId=${warehouseId}`); 
    const filter = filters.join(',');

    this.stockDocumentService.getProductLedgerReport(productId,warehouseId)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          if (response.success) {
            this.productLedgerReport.set(response.data.items);
          }
        },
        error: (error) => {},
      });
  }

  closeproductLedgerReportModal(){
      this.productLedgerReport.set(null);
  }



}
