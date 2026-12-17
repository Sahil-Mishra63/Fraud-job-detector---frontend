
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService, UserRole } from '../services/auth.service';
import { catchError, map, of } from 'rxjs';

export const roleGuard: CanActivateFn = (route) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const allowedRoles = route.data['roles'] as UserRole[];

  if (!authService.isLoggedIn()) {
    return router.createUrlTree(['/login']);
  }

  return authService.getMe().pipe(
    map(response => {
      if (allowedRoles.includes(response.user.role)) {
        return true;
      }

      if (response.user.role === 'ADMIN') {
        return router.createUrlTree(['/admin/dashboard']);
      }

      return router.createUrlTree(['/dashboard']);
    }),
    catchError(() => {
      authService.logout();
      return of(router.createUrlTree(['/login']));
    })
  );
};
