import { Component } from '@angular/core';
import { TableAction, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-cost-center',
  templateUrl: './cost-center.component.html',
  styleUrl: './cost-center.component.scss'
})
export class CostCenterComponent {
costCenterBreadCrumb = [
  { label: 'Dashboard', url: '/dashboard/' }, 
  { label: 'Cost Center', url: '/administrative/cost-center' }]
  costCenterColumns :TableColumn[] = [
    { field: 'code', header: 'Code' },
    { field: 'costCenter', header: 'Cost center' },
    
  ];
  costCenterActions :TableAction[] = [
    { label: 'Edit', icon: 'pi pi-pencil', action: 'edit' },
    { label: 'Delete', icon: 'pi pi-trash', action: 'delete' }
  ];

  // onEditCostCenter() {
  //   console.log('Edit cost center');
  // }

  // onDeleteCostCenter() {
  //   console.log('Delete cost center');
  // }
}

