import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../../core/services/auth.service';
import { ToastrService } from 'ngx-toastr';
import { finalize, switchMap, tap } from 'rxjs';
import { FieldErrorComponent } from "../../../../shared/validators/field-error/field-error.component";
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, CommonModule, ReactiveFormsModule, FieldErrorComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

    loginForm!: FormGroup;
    isSubmitting = false;
  
    constructor(private fb: FormBuilder,
      private authService: AuthService,
      private router: Router,   
      private toastr: ToastrService) {}
  
  ngOnInit(): void {
      this.loginForm = this.fb.group({
        username: ['', [Validators.required, Validators.minLength(3)]],
        password: ['', [Validators.required, Validators.minLength(6)]]
      });
  }

  onSubmit(): void {
  if (this.loginForm.invalid) {
    this.loginForm.markAllAsTouched();
    return;
  }

  this.isSubmitting = true;

  this.authService.login(this.loginForm.value)
    .pipe(
        finalize(() => this.isSubmitting = false),
        tap(res => {this.authService.saveTokens(res.data);}),
        switchMap(() => this.authService.loadCurrentUser()))
    .subscribe({
      next: () => {
          this.toastr.success('ورود موفقیت آمیز بود','موفق');
          this.router.navigate(['/']);
      },
      error: (err) => {}
    });
  }

}
