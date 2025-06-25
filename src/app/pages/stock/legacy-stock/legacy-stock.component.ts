import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-legacy-stock',
  templateUrl: './legacy-stock.component.html',
  styleUrl: './legacy-stock.component.scss'
})
export class LegacyStockComponent {
constructor(private router: Router) {}
  breadcrumbItems = [
    { label: 'Dashboard', url: '/' },
    { label: 'Legacy Stock', url: '/stock/legacy-stock' }
  ];
  legacyStockColumns = [
    { header: 'Created at', field: 'createdAt' },
    { header: 'Status', field: 'status' },
  ];
  legacyStockItems = [
    { createdAt: '2023-10-01', status: 'Active' },
    { createdAt: '2023-10-02', status: 'Inactive' },
    { createdAt: '2023-10-03', status: 'Active' }
  ];
  legacyStockActions = [
    { label: 'View', icon: 'pi pi-eye', action: 'view' },]
    addLegacyStock(){
      this.router.navigate(['/stock/legacy-stock/add']);
    }
}
