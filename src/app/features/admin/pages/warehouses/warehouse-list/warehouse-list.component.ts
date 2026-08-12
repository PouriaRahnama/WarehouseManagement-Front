import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, finalize } from 'rxjs';
import { PaginationComponent } from "../../../../../shared/components/pagination/pagination.component";
import { JalaliDatePipe } from "../../../../../shared/pipes/jalali-date.pipe";
import { ApiService } from '../../../../../core/services/api.service';
import { ModalComponent } from "../../../../../shared/components/modal/modal.component";
import { RouterLink } from '@angular/router';
import { Warehouse } from '../../../../../core/models/warehouse.model';
import { WarehouseService } from '../../../../../core/services/warehouse.service';

@Component({
  selector: 'app-warehouse-list',
  standalone: true,
  imports: [PaginationComponent, JalaliDatePipe,
     ReactiveFormsModule,
      ModalComponent,RouterLink],
  templateUrl: './warehouse-list.component.html',
  styleUrl: './warehouse-list.component.css'
})
export class WarehouseListComponent implements OnInit {

  searchForm!: FormGroup;
  baseUrl!: string;

  warehouses = signal<Warehouse[]>([]);
  loading = signal(false);
  totalCount = signal(0);
  totalPages = signal(0);
  page = signal(1);
  pageSize = signal(5);
  selectedWarehouse: Warehouse | null = null;
  
  constructor(
    private fb: FormBuilder,
    private warehouseService: WarehouseService,
    private apiService:ApiService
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

    if (name) {
      filters.push(`name=*${name}`);
    }
    if (location) {
      filters.push(`location=*${location}`);
    }
    if (code) {
      filters.push(`code=*${code}`);
    }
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
    this.selectedWarehouse = warehouse;
  }

  closeModal() {
    this.selectedWarehouse = null;
  }
}
