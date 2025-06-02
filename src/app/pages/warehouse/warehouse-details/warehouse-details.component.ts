import { Component } from '@angular/core';

@Component({
  selector: 'app-warehouse-details',
  templateUrl: './warehouse-details.component.html',
  styleUrl: './warehouse-details.component.scss'
})
export class WarehouseDetailsComponent {
warehouseDetailsBreadCrumb = [
  { label: 'Dashboard', url: '/dashboard/' },
  { label: 'Warehouses', url: '/warehouse' },
  { label: 'Warehouse Details', url: '/warehouse/details' }]
}
