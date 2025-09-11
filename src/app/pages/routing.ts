import { Routes } from '@angular/router';
import { ManageDocumentComponent } from './stock/legacy-stock/components/manage-document/manage-document.component';

const Routing: Routes = [
  {
    path: 'dashboard',
    loadChildren: () => import('./dashboard/dashboard.module').then((m) => m.DashboardModule),
  },
  {
    path: 'account/profile',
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
    path: 'warehouse',
    loadChildren: () => import('./warehouse/warehouse.module').then((m) => m.WarehouseModule),
  },
    {
    path: 'invoices',
    loadChildren: () => import('./invoices/invoices.module').then((m) => m.InvoicesModule),
  },
    {
    path: 'reports',
    loadChildren: () => import('./reports/reports.module').then((m) => m.ReportsModule),
  },
   {
    path: 'administrative',
    loadChildren: () => import('./administrative/administrative.module').then((m) => m.AdministrativeModule),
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
  { path: 'legacy-stock/manage-document/:id', component: ManageDocumentComponent }
  
];

export { Routing };
