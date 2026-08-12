import { CreateInStockDocumentModalComponent } from "../../../components/create-in-stock-document-modal/create-in-stock-document-modal.component";
import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, finalize } from 'rxjs';
import { PaginationComponent } from "../../../../../shared/components/pagination/pagination.component";
import { JalaliDatePipe } from "../../../../../shared/pipes/jalali-date.pipe";
import { ApiService } from '../../../../../core/services/api.service';
import { ModalComponent } from "../../../../../shared/components/modal/modal.component";
import { RouterLink } from '@angular/router';
import { StockDocument } from "../../../../../core/models/StockDocument.model";
import { StockDocumentService } from "../../../../../core/services/stock-document.service";
import { StockDocumentTypePipe } from "../../../../../shared/pipes/stock-document-type.pipe";
import { StockDocumentStatusPipe } from "../../../../../shared/pipes/stock-document-status.pipe";
import { WarehouseService } from "../../../../../core/services/warehouse.service";
import { DOC_STATUS_OPTION, DocStatusOption } from "../../../../../core/models/doc-statuse.constant";
import { DOC_TYPE_OPTION, DocTypeOption } from "../../../../../core/models/doc-type.constant";


@Component({
  selector: 'app-stock-document-list',
  standalone: true,
  imports: [CreateInStockDocumentModalComponent, CommonModule, PaginationComponent, JalaliDatePipe,
    ReactiveFormsModule,
    ModalComponent, RouterLink, StockDocumentTypePipe, StockDocumentStatusPipe],
  templateUrl: './stock-document-list.component.html',
  styleUrl: './stock-document-list.component.css'
})


export class StockDocumentListComponent {

  searchForm!: FormGroup;
  baseUrl!: string;

  stockDocuments = signal<StockDocument[]>([]);
  loading = signal(false);
  totalCount = signal(0);
  totalPages = signal(0);
  page = signal(1);
  pageSize = signal(5);
  statuses : DocStatusOption[] = DOC_STATUS_OPTION;
  types : DocTypeOption[] = DOC_TYPE_OPTION;
  selectedStockDocument: StockDocument | null = null;
  
  constructor(
    private fb: FormBuilder,
    private stockDocumentService: StockDocumentService, private warehouseService: WarehouseService,
    private apiService:ApiService
  ) {}

  ngOnInit(): void {
    this.baseUrl = this.apiService.baseUrlForImages;
    
    this.searchForm = this.fb.group({
      number: [''],
      status: [null],
      type: [null],
    });

    this.loadProducts();

    this.searchForm.valueChanges.pipe(debounceTime(500)).subscribe(() => {
      this.page.set(1);
      this.loadProducts();
    });
  }
  
  loadProducts(): void {
    this.loading.set(true);

    const number = this.searchForm.get('number')?.value?.trim();
    const status = this.searchForm.get('status')?.value ?? 0;
    const type = this.searchForm.get('type')?.value ?? 0;
    let filters: string[] = [];

    if (number) {
      filters.push(`number=*${number}`);
    }
    if (status) {
      filters.push(`status=${status}`);
    }
    if (type) {
      filters.push(`type=${type}`);
    }
    const filter = filters.join(',');

    this.stockDocumentService
      .getAllStockDocuments(this.page(), this.pageSize(), '', filter)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          if (response.success) {

            const stockDocuments = response.data.items;

            stockDocuments.forEach(c => {

              if(c.toWarehouseId){
                  this.warehouseService.getByWarehouseId(`${c.toWarehouseId}`).subscribe(res => {
                    c.toWarehouseIdName = res.data.name; 
                  });
              }
   
              if(c.fromWarehouseId){
                  this.warehouseService.getByWarehouseId(`${c.fromWarehouseId}`).subscribe(res => {
                    c.fromWarehouseName =  res.data.name; 
                  });
              }
            });

            this.stockDocuments.set(stockDocuments);
            this.totalCount.set(response.data.totalCount);
            this.totalPages.set(response.data.totalPages);
          }
        },
        error: (error) => {},
      });
  }

  changePage(newPage: number): void {
    this.page.set(newPage);
    this.loadProducts();
  }

  clearFilters(): void {
    this.searchForm.reset();
  }

  openDetails(stockDocument: StockDocument) {
    this.selectedStockDocument = stockDocument;
  }

  closeModal() {
    this.selectedStockDocument = null;
  }

  
  showCreateDocModal = false;

  openCreateDocModal(): void {
    this.showCreateDocModal = true;
  }

  closeCreateDocModal(): void {
    this.showCreateDocModal = false;
    this.loadProducts();
  }

  onDocCreated(): void {
    this.showCreateDocModal = false;
    this.loadProducts();
  }

}
