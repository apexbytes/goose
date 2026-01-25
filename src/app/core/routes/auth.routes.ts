import {Routes} from '@angular/router';
import {AuthLayout} from '@app/core/layouts/auth/auth.layout';

export const AUTH_ROUTES: Routes = [
  {
    path: '',
    component: AuthLayout,
    children: [
      {
        path: 'login',
        loadComponent: () => import('@app/pages/auth/login/login.component').then(m => m.LoginComponent),
        data: {title: 'Login'}
      },
      {
        path: 'forgot-pwd',
        loadComponent: () => import('@app/pages/auth/forgot-pwd/forgot-pwd.component').then(m => m.ForgotPwdComponent),
        data: {title: 'Forgot Password'}
      },
      {
        path: 'reset-pwd',
        loadComponent: () => import('@app/pages/auth/reset-pwd/reset-pwd.component').then(m => m.ResetPwdComponent),
        data: {title: 'Reset Password'}
      },
      {
        path: '**',
        redirectTo: 'login'
      }
    ]
  }
  ]
