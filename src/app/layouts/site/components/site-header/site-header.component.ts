import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [CommonModule,RouterLink,RouterLinkActive],
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.css'
})
export class SiteHeaderComponent {


  private router = inject(Router);
  private authService = inject(AuthService);
  currentUser$ = this.authService.currentUser$;


  logout() {
      this.authService.logout();
      this.router.navigate(['/login']);
    }

}
