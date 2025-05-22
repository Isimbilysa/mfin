import { Routes } from '@angular/router';

const Routing: Routes = [
  {
    path: 'dashboard',
    loadChildren: () => import('./dashboard/dashboard.module').then((m) => m.DashboardModule),
  },
  {
    path: 'crafted/pages/profile',
    loadChildren: () => import('./profile/profile.module').then((m) => m.ProfileModule),
  },
    {
    path: 'recieve-inventory',
    loadChildren: () => import('./recieve-inventory/recieve-inventory/recieve-inventory.module').then((m) => m.RecieveInventoryModule),
  },{
    path: 'department-stock',
    loadChildren: () => import('./department-stock/department-stock.module').then((m) => m.DepartmentStockModule),
  },
  {
    path: 'stock',
    loadChildren: () => import('./stock/stock.module').then((m) => m.StockModule),
  },
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'error/404',
  },
];

export { Routing };
