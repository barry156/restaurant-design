import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Routes } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: '<router-outlet />'
})
class AppComponent {}

import { authGuard } from './app/core/guards/auth.guard';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./app/features/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'about',
    loadComponent: () => import('./app/features/about/about.component').then(m => m.AboutComponent)
  },
  {
    path: 'locations',
    loadComponent: () => import('./app/features/locations/locations.component').then(m => m.LocationsComponent)
  },
  {
    path: 'menu',
    loadComponent: () => import('./app/features/menu/menu.component').then(m => m.MenuComponent)
  },
  {
    path: 'reservation',
    loadComponent: () => import('./app/features/reservation/reservation.component').then(m => m.ReservationComponent),
    canActivate: [authGuard]
  },
  {
    path: 'login',
    loadComponent: () => import('./app/features/auth/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./app/features/auth/register.component').then(m => m.RegisterComponent)
  },
  { path: '**', redirectTo: '' }
];

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(withFetch()),
    provideAnimations()
  ]
}).catch(err => console.error(err));
