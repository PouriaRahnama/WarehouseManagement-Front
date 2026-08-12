import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output, signal } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FieldErrorComponent } from "../../../../shared/validators/field-error/field-error.component";
import { ToastrService } from 'ngx-toastr';
import { GetWarehouses } from '../../../../core/models/warehouse.model';
import { GetProducts } from '../../../../core/models/product.model';
import { ProductService } from '../../../../core/services/product.service';
import { WarehouseService } from '../../../../core/services/warehouse.service';
import { StockDocumentService } from '../../../../core/services/stock-document.service';

@Component({
  selector: 'app-create-in-stock-document-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FieldErrorComponent],
  templateUrl: './create-in-stock-document-modal.component.html',
  styleUrl: './create-in-stock-document-modal.component.css'
})
export class CreateInStockDocumentModalComponent implements OnInit {
  createInForm!: FormGroup;

  currentStep = signal(1);
  isSubmitting = signal(false);


  @Output() closeModal = new EventEmitter<void>();
  @Output() createDocCreated = new EventEmitter<void>();

  warehouses: GetWarehouses[] = [];
  products: GetProducts[] = [];

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private warehouseService: WarehouseService,
    private stockDocumentService: StockDocumentService,
    private toastr: ToastrService,
  ) {}

  ngOnInit(): void {
    this.createInForm = this.fb.group({
      toWarehouseId: [null],
      fromWarehouseId: [null],
      items: this.fb.array([]), // اقلام سند 
    });

    this.warehouseService.getWarehouses().subscribe((res) => {
      this.warehouses = res.data.items;
    });

    this.productService.getProducts().subscribe((res) => {
      this.products = res.data.items;
    });

    this.addItem();
  }

  get items() {
    return this.createInForm.get('items') as FormArray;
  }

  addItem() {
    const itemForm = this.fb.group({
      productId: [null, Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]]
    });

    this.items.push(itemForm);
  }

  removeItem(index: number) {
    if (this.items.length > 1) this.items.removeAt(index);
  }

  nextStep() {
    if (!this.createInForm.get('toWarehouseId')?.value && !this.createInForm.get('fromWarehouseId')?.value) {
      this.toastr.error('انتخاب یک انبار اجباری است.', 'خطا');
      return;
    }
    else {
      this.currentStep.update(val => val + 1);
    }
  }

  prevStep() {
   this.currentStep.set(1);
  }

  onSubmit() {
    if (this.createInForm.invalid) {
      this.createInForm.markAllAsTouched();
      return;
    }

   this.isSubmitting.set(true);
    if(this.createInForm.get('toWarehouseId')?.value && !this.createInForm.get('fromWarehouseId')?.value)
    {        
      this.stockDocumentService.createInStockDocument(this.createInForm.value).subscribe({
        next: (res) => {
            this.isSubmitting.set(false);
            this.createDocCreated.emit();
            this.toastr.success(res.message || 'سند با موفقیت ایجاد شد.', 'موفق');
        },
        error: () => (this.isSubmitting.set(false)),
      });
    }else if (!this.createInForm.get('toWarehouseId')?.value && this.createInForm.get('fromWarehouseId')?.value)
    {
      this.stockDocumentService.createOutStockDocument(this.createInForm.value).subscribe({
        next: (res) => {
            this.isSubmitting.set(false);
            this.createDocCreated.emit();
            this.toastr.success(res.message || 'سند با موفقیت ایجاد شد.', 'موفق');
        },
        error: () => (this.isSubmitting.set(false)),
      });
    }
    else if (this.createInForm.get('toWarehouseId')?.value && this.createInForm.get('fromWarehouseId')?.value)
    {
      if(this.createInForm.get('toWarehouseId')?.value === this.createInForm.get('fromWarehouseId')?.value)
      {
        this.toastr.error('انتقال بین یک انبار امکان پذیر نمی باشد.', 'خطا');
        this.isSubmitting.set(false);
        return;
      }

      this.stockDocumentService.createTransferStockDocument(this.createInForm.value).subscribe({
        next: (res) => {
            this.isSubmitting.set(false);
            this.createDocCreated.emit();
            this.toastr.success(res.message || 'سند با موفقیت ایجاد شد.', 'موفق');
        },
        error: () => (this.isSubmitting.set(false)),
      });
    }

  



  }
}
