import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FieldErrorComponent } from '../../../../shared/validators/field-error/field-error.component';
import { InvoiceStatus } from '../../../../core/models/Invoice.model';
import { InvoiceService } from '../../../../core/services/invoice.service';

@Component({
  selector: 'app-change-invoice-status-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FieldErrorComponent],
  templateUrl: './change-invoice-status-modal.component.html',
  styleUrl: './change-invoice-status-modal.component.css',
})
export class ChangeInvoiceStatusModalComponent implements OnChanges {

  @Input() invoiceId!: string | null;
  @Input() currentStatus!: InvoiceStatus | null;

  @Output() closeModal = new EventEmitter<void>();
  @Output() statusChanged = new EventEmitter<void>();

  statusForm!: FormGroup;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private invoiceService: InvoiceService
  ) {

  this.statusForm = this.fb.group({
    status: [null, Validators.required]
  });
  }

  statuses = [
    { label: 'در انتظار پرداخت', value: InvoiceStatus.Pending },
    { label: 'پرداخت شده', value: InvoiceStatus.Paid }
  ];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['currentStatus'] && this.currentStatus !== null && this.currentStatus !== undefined) {
      this.statusForm.patchValue({
        status: Number(this.currentStatus)
      });
    }
  }

  onSubmit(): void {
    if (this.statusForm.invalid) {
      this.statusForm.markAllAsTouched();
      return;
    }

    if (!this.invoiceId) {
      return;
    }

    this.isSubmitting = true;
    const status = this.statusForm.value.status as InvoiceStatus;

    this.invoiceService.ChangeStatus(this.invoiceId, status)
    .subscribe({
      next: () => {
        this.isSubmitting = false;

        this.statusChanged.emit();
        this.closeModal.emit();
      },
      error: (err) => {
        this.isSubmitting = false;
      }
    });
  }


}
