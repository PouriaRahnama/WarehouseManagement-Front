import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../../../../core/services/api.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { FieldErrorComponent } from '../../../../../shared/validators/field-error/field-error.component';
import { finalize, Observable } from 'rxjs';
import { ApiResponse } from '../../../../../core/models/api-response.model';
import { WarehouseService } from '../../../../../core/services/warehouse.service';
import { UpdateWarehouse } from '../../../../../core/models/update-warehouse.model';
import { CreateWarehouse } from '../../../../../core/models/create-warehouse.model';
@Component({
  selector: 'app-warehouse-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CommonModule, FieldErrorComponent],
  templateUrl: './warehouse-form.component.html',
  styleUrl: './warehouse-form.component.css'
})
export class WarehouseFormComponent {
  warehouseForm!: FormGroup;
  isSubmitting: boolean = false;
  warehouseId: string | null = null;
  isEditMode: boolean = false;

  constructor(private fb: FormBuilder,
    private warehouseService:WarehouseService,
    private apiService:ApiService,
    private router: Router,
    private toastr: ToastrService,
    private route: ActivatedRoute) {
  }

  ngOnInit(): void {
    this.initForm();

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.warehouseId = idParam;
      this.loadwarehouseForEdit();
    }
  }

  private initForm(): void {
    this.warehouseForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      location: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  private loadwarehouseForEdit(): void {
    if (!this.warehouseId) return;

    this.isSubmitting = true;
    this.warehouseService.getByWarehouseId(this.warehouseId)
      .pipe(finalize(() => this.isSubmitting = false))
      .subscribe({
        next: (res) => {       
          this.warehouseForm.patchValue({
            name: res.data.name,
            location: res.data.location
          });
        },
        error: (err) => {
          this.router.navigate(['/admin/warehouses']);
        }
      });
  }

  onSubmit(): void {
    if (this.warehouseForm.valid) {
      this.isSubmitting = true;

      let request : Observable<ApiResponse<string | boolean>>;
      if(this.isEditMode && this.warehouseId)
      {
        const model: UpdateWarehouse = this.warehouseForm.value;
        model.warehouseId = this.warehouseId.toString();
        request = this.warehouseService.UpdateWarehouse(model)
      }
      else{
        const model: CreateWarehouse = this.warehouseForm.value;
        request = this.warehouseService.createWarehouse(model)
      }

      request.pipe(finalize(() => this.isSubmitting = false))
        .subscribe({
        next: (res) => {
          this.toastr.success(res.message || 'انبار با موفقیت ایجاد شد.', 'موفق');
          this.router.navigate(['/admin/warehouses']);
        },
        error: (err) => {}
      });  

    } 
    else {
      this.warehouseForm.markAllAsTouched(); 
    }
  }
}
