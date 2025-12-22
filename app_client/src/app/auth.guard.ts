import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);

  // Only access localStorage in the browser
  const token =
    typeof window !== 'undefined'
      ? localStorage.getItem('travlr-token')
      : null;

  if (token) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};
