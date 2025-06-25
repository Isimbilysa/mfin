import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-warehouse-create',
  templateUrl: './warehouse-create.component.html',
  styleUrl: './warehouse-create.component.scss',
})
export class WarehouseCreateComponent {
  breadCrumbItems = [
    {
      label: 'Dashboard',
      url: '/dashboard/',
    },
    {
      label: 'Warehouse',
      url: '/warehouse/list',
    },
    {
      label: 'Create Warehouse',
      url: '/warehouse/create',
    },
  ];
  constructor(private router: Router) {}
  onBack() {
    this.router.navigate(['/warehouse/list']);
  }
  items = [];
}
