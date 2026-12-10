import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

/**
 * Waits for the session before deciding. The previous guard checked a signal
 * that was still empty right after a page reload and sent logged-in users to /login.
 */
export const authGuard: CanActivateFn = async (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!auth.available) return true; // demo mode
  await auth.ready;
  return auth.isLoggedIn() ? true : router.createUrlTree(['/anmelden'], { queryParams: { weiter: state.url } });
};
