import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  { path: '', title: 'Tavola – Restaurant', loadComponent: () => import('./features/home.component').then((m) => m.HomeComponent) },
  { path: 'speisekarte', title: 'Speisekarte | Tavola', loadComponent: () => import('./features/menu.component').then((m) => m.MenuComponent) },
  { path: 'standorte', title: 'Standorte | Tavola', loadComponent: () => import('./features/locations.component').then((m) => m.LocationsComponent) },
  { path: 'reservieren', title: 'Tisch reservieren | Tavola', canActivate: [authGuard], loadComponent: () => import('./features/reservation.component').then((m) => m.ReservationComponent) },
  { path: 'meine-reservierungen', title: 'Meine Reservierungen | Tavola', canActivate: [authGuard], loadComponent: () => import('./features/my-reservations.component').then((m) => m.MyReservationsComponent) },
  { path: 'anmelden', title: 'Anmelden | Tavola', loadComponent: () => import('./features/auth.component').then((m) => m.AuthComponent) },
  { path: '**', title: 'Seite nicht gefunden | Tavola', loadComponent: () => import('./features/not-found.component').then((m) => m.NotFoundComponent) },
];
