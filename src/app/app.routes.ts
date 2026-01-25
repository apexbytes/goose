import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./core/routes/auth.routes').then(m => m.AUTH_ROUTES)
  },
  {
    path: 'd',
    loadChildren: () => import('./core/routes/dashboard.routes').then(m => m.DASHBOARD_ROUTES)
  },
  {
    path: '**',
    redirectTo: 'auth'
  }
];
