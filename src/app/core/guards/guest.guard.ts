import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { catchError, map, of } from 'rxjs';

export const guestGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // const token = authService.getAccessToken();

  // if (!token) {
  //   return true;
  // }

  // return authService.loadCurrentUser().pipe(
  //   map(res => res?.success ? router.createUrlTree(['/home']) : true),
  //   catchError(() => of(true))
  // );

  return true;

};
