import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TableAction, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-warehouse-list',
  templateUrl: './warehouse-list.component.html',
  styleUrl: './warehouse-list.component.scss',
})
export class WarehouseListComponent {
  constructor(private router: Router) {}
  warehouseBreadCrumb = [
    {
      label: 'Dashboard',
      url: '/dashboard/',
    },
    {
      label: 'Warehouse List',
      url: '/warehouse/list',
    },
  ];
  warehouseColumns: TableColumn[] = [
    { field: 'warehouseName', header: 'Name' },
    { field: 'code', header: 'Code' },
    { field: 'description', header: 'Description' },
    { field: 'storageCapacity', header: 'Storage Capacity' },
    { field: 'type', header: 'Type' },
    { field: 'location', header: 'Location' },
    { field: 'status', header: 'Status' },
  ];
  warehouseActions: TableAction[] = [
    { label: 'View', icon: 'fa fa-eye', action: 'View' },
  ];
  onCreateWarehouse() {
    this.router.navigate(['warehouse/create']);
  }
}
