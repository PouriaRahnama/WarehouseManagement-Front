import { Component, signal } from '@angular/core';
import { ProductService } from '../../../../core/services/product.service';
import { Product } from '../../../../core/models/product.model';
import { SeparateAmountPipe } from "../../../../shared/pipes/separate-amount.pipe";
import { ApiService } from '../../../../core/services/api.service';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PaginationComponent } from "../../../../shared/components/pagination/pagination.component";
import { ActivatedRoute, Router } from '@angular/router';
import { ModalComponent } from "../../../../shared/components/modal/modal.component";
import { JalaliDatePipe } from "../../../../shared/pipes/jalali-date.pipe";

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [PaginationComponent, ReactiveFormsModule, SeparateAmountPipe, ModalComponent, JalaliDatePipe],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {

  searchForm!: FormGroup;
  baseUrl!: string;

  products = signal<Product[]>([]);
  page = signal(1);
  pageSize = signal(8);
  orderBy = signal('');
  filter = signal('');
  totalPages = signal(0);
  totalCount = signal(0);
  selectedProduct: Product | null = null;

  changePage(newPage: number): void {
    this.page.set(newPage);
    this.loadProducts();
  }

  constructor(private productService: ProductService,
    private apiService:ApiService,
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.baseUrl = this.apiService.baseUrlForImages;
    const params = this.route.snapshot.queryParams;

    this.searchForm = this.fb.group({
     q: params['q'] || '',
    searchBy: params['searchBy'] || 'name'
    });
    this.loadProducts();
  }

  loadProducts(): void {
    const { q, searchBy } = this.searchForm.value;
    const searchText = q?.trim();

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { 
        q: searchText || null,
        searchBy: searchText ? searchBy : null 
      },
      queryParamsHandling: 'merge', 
    });
    
      let filterValue = searchText ? `${searchBy}=*${searchText}` : '';
      this.filter.set(filterValue);
    
      this.productService
        .getAllProducts(this.page(), this.pageSize(), this.orderBy(), this.filter())
        .subscribe({
          next: (res) => {
            if (res.success) {
                this.products.set(res.data.items);
                this.totalCount.set(res.data.totalCount);
                this.totalPages.set(res.data.totalPages);
            }
          },
          error: (err) => {}
        });
  }


  ResetForm(){
    this.searchForm.reset()
    this.searchForm.patchValue({
      searchBy: 'name',
      q: ''
    });
  }

  openDetails(product: Product) {
    this.selectedProduct = product;
  }

  closeModal() {
    this.selectedProduct = null;
  }

}
