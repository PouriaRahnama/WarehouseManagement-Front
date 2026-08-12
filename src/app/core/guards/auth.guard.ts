import { inject } from '@angular/core';
import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { catchError, map, Observable, of } from 'rxjs';

export const authGuard: CanActivateFn = (route, state): boolean | UrlTree  | Observable<boolean | UrlTree>  => {
  const authService = inject(AuthService);
  const router = inject(Router);

//   const token = authService.getAccessToken();
//   if (!token) {
//     return createLoginUrlTree(router, state.url);
//   }

//   return authService.loadCurrentUser().pipe(
//       map((response) => {
//         if (!response || !response.success) {
//         return createLoginUrlTree(router, state.url);
//         }
//         return true;
//       }),
//       catchError(() =>
//         of(
//           createLoginUrlTree(router, state.url)
//         ),
//       ),
//     );

// } 

// function createLoginUrlTree(router: Router, returnUrl: string): UrlTree {
//   return router.createUrlTree(['/login'], {
//     queryParams: { returnUrl }
//   });

 return true;
}