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
    path: 'expropriation/list',
    loadChildren: () => import('../pages/expropriation/expropriation-list/expropriation-list.module').then((m) => m.ExpropriationListModule),
  },
  {
    path: 'expropriation/create',
    loadChildren: () => import('../pages/expropriation/initialize-expropriation/initialize-expropriation.module').then((m) => m.InitializeExpropriationModule),
  },
  {
    path: 'expropriation/document',
    loadChildren: () => import('../pages/expropriation/expropriation-document-list/expropriation-document-list.module').then((m) => m.ExpropriationDocumentListModule),
  },
  {
    path: 'expropriation/details',
    loadChildren: () => import('../pages/expropriation/view-expropriation/view-expropriation.module').then((m) => m.ViewExpropriationModule),
  },
  {
    path: 'expropriation/valuation/details',
    loadChildren: () => import('../pages/expropriation/expropriation-valuation/expropriation-valuation.module').then((m) => m.ExpropriationValuationModule),
  },
  {
    path: 'expropriation/valuation/details/document',
    loadChildren: () => import('../pages/expropriation/expropriation-valuation/document/document-list/document-list.module').then((m) => m.DocumentListModule),
  },
  {
    path: 'expropriation/valuation/add',
    loadChildren: () => import('./expropriation/expropriation-valuation/valuation-details/initiate-valuation/initiate-valuation.module').then((m) => m.InitiateValuationModule),
  },
  {
    path: 'expropriation/valuation/view/details',
    loadChildren: () => import('./expropriation/expropriation-valuation/valuation-details/view-valuation-details/view-valuation-details.module').then((m) => m.ViewValuationDetailsModule),
  },
  {
    path: 'document/list',
    loadChildren: () => import('../pages/document/document-list/document-list.module').then((m) => m.DocumentListModule),
  },
  // {
  //   path: 'citizen/facing',
  //   loadChildren: () => import('../pages/citizen-facing-tool/citizen-facing-tool.module').then((m) => m.CitizenFacingToolModule),
  // },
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
