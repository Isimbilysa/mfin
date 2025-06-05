import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TableAction, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-cost-center',
  templateUrl: './cost-center.component.html',
  styleUrl: './cost-center.component.scss'
})
export class CostCenterComponent {
  constructor(private router: Router) {}
  costCenterBreadCrumb = [
    { label: 'Dashboard', url: '/dashboard/' },
    { label: 'Cost Center', url: '/administrative/cost-center' }
  ];
  costCenterColumns: TableColumn[] = [
    { field: 'code', header: 'Code' },
    { field: 'costCenter', header: 'Cost center' },
    
  ];
  costCenterActions :TableAction[] = [
    { label: 'Assign item unit', icon: 'pi pi-pencil', action: 'assign' },
  ];

  costCenters = [
    { code: 'CC001', costCenter: 'Cost Center 1' },
    { code: 'CC002', costCenter: 'Cost Center 2' },
    { code: 'CC003', costCenter: 'Cost Center 3' },
  ];
  
  onAssignItemUnit() {
    console.log('Navigate to assign item unit page');
    this.router.navigate(['/administrative/cost-center/assign-items']);
  }
  onActionClicked(event: { action: string; item: any }) {
    console.log('Action clicked:', event.action, 'on item:', event.item);
    if (event.action === 'assign') {
      this.onAssignItemUnit();
    }
  }
}

