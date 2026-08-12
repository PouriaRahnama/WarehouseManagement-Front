import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InvoiceService } from '../../../../core/services/invoice.service';
import { FieldErrorComponent } from "../../../../shared/validators/field-error/field-error.component";
import { CustomerService } from '../../../../core/services/customer.service';
import { ProductService } from '../../../../core/services/product.service';
import { Customer, GetCustomers } from '../../../../core/models/customer.model';
import { GetProducts, Product } from '../../../../core/models/product.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-invoice-create-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FieldErrorComponent],
  templateUrl: './invoice-create-modal.component.html',
  styleUrl: './invoice-create-modal.component.css',
})
export class InvoiceCreateModalComponent implements OnInit {
  invoiceForm!: FormGroup;
  currentStep = 1; // مرحله فعلی
  isSubmitting = false;
  @Output() closeModal = new EventEmitter<void>();
  @Output() invoiceCreated = new EventEmitter<void>();

  customers: GetCustomers[] = [];
  products: GetProducts[] = [];

  constructor(
    private fb: FormBuilder,
    private invoiceService: InvoiceService,
    private customerService: CustomerService,
    private productService: ProductService,
    private toastr: ToastrService,
  ) {}

  ngOnInit(): void {
    this.invoiceForm = this.fb.group({
      customerId: [null, Validators.required],
      items: this.fb.array([]), // محصولات فاکتور
    });

    this.customerService.getCustomers().subscribe((res) => {
      this.customers = res.data.items;
    });

    this.productService.getProducts().subscribe((res) => {
      this.products = res.data.items;
    });

    this.addItem();
  }

  get items() {
    return this.invoiceForm.get('items') as FormArray;
  }

  addItem() {
    const itemForm = this.fb.group({
      productId: [null, Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]],
      discountPercent: [0,[Validators.required, Validators.min(0), Validators.max(100)]],
    });
    this.items.push(itemForm);
  }

  removeItem(index: number) {
    if (this.items.length > 1) this.items.removeAt(index);
  }

  nextStep() {
    if (this.invoiceForm.get('customerId')?.valid) {
      this.currentStep = 2;
    } else {
      this.invoiceForm.get('customerId')?.markAsTouched();
    }
  }

  prevStep() {
    this.currentStep = 1;
  }

  onSubmit() {
    if (this.invoiceForm.invalid) {
      this.invoiceForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.invoiceService.createInvoice(this.invoiceForm.value).subscribe({
      next: (res) => {
        this.isSubmitting = false;
        this.invoiceCreated.emit();
        this.toastr.success(res.message || 'فاکتور با موفقیت ایجاد شد.', 'موفق');
      },
      error: () => (this.isSubmitting = false),
    });
  }
}
