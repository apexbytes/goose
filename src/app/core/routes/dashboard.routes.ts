import {Routes} from '@angular/router';
import {DashboardLayout} from '@app/core/layouts/dashboard/dashboard.layout';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    component: DashboardLayout,
    children: [
      {
        path: 'home',
        loadComponent: () => import('@app/pages/dashboard/home/home.component').then(m => m.HomeComponent),
        data: {title: 'Dashboard'}
      },
      {
        path: 'categories',
        loadComponent: () => import('@app/pages/dashboard/categories/categories.component').then(m => m.CategoriesComponent),
        data: {title: 'Categories'}
      },
      {
        path: 'roles',
        loadComponent: () => import('@app/pages/dashboard/roles/roles.component').then(m => m.RolesComponent),
        data: {title: 'Roles'}
      },
      {
        path: 'users',
        loadComponent: () => import('@app/pages/dashboard/users/users.component').then(m => m.UsersComponent),
        data: {title: 'Users'}
      },
      {
        path: 'blog',
        loadComponent: () => import('@app/pages/dashboard/blog/blog.component').then(m => m.BlogComponent),
        data: {title: 'Blog'}
      },
      {
        path: 'partners',
        loadComponent: () => import('@app/pages/dashboard/partner/partner.component').then(m => m.PartnerComponent),
        data: {title: 'Partners'}
      },
      {
        path: 'testimonials',
        loadComponent: () => import('@app/pages/dashboard/testimonial/testimonial.component').then(m => m.TestimonialComponent),
        data: {title: 'Testimonials'}
      },
      {
        path: 'vehicles',
        loadComponent: () => import('@app/pages/dashboard/vehicle/vehicle.component').then(m => m.VehicleComponent),
        data: {title: 'Vehicles'}
      },
      {
        path: 'profile',
        loadComponent: () => import('@app/pages/dashboard/profile/profile.component').then(m => m.ProfileComponent),
        data: {title: 'Profile'}
      },
      {
        path: 'help',
        loadComponent: () => import('@app/pages/dashboard/help/help.component').then(m => m.HelpComponent),
        data: {title: 'Help'}
      },
      {
        path: '**',
        redirectTo: 'home'
      }
    ]
  }
]
