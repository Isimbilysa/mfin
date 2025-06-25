import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TableAction, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-item-units',
  templateUrl: './item-units.component.html',
  styleUrl: './item-units.component.scss'
})
export class ItemUnitsComponent {
  constructor(private router: Router) {}
itemUnitsBreadCrumb = [
  { label: 'Dashboard',
    url: '/dashboard/'  },
  { label: 'Item Units', url: '/administrative/item-units' },
];
  itemUnitsColumns :TableColumn[]= [
    { field: 'code', header: 'Code' },
    { field: 'name', header: 'Name' },
    { field: 'description', header: 'Description'},

    { field: 'itemsPerUnit', header: 'Items Per Unit' },
  ];

  itemUnitsActions: TableAction[] = [
    { label: 'Edit', icon: 'pi pi-pencil', action: 'edit' },
  ];
  onCreateItemUnit() {
    // Logic to navigate to the create item unit page
    // This could be a router navigation or a modal open, depending on your application structure
    console.log('Navigate to create item unit page');
    this.router.navigate(['/administrative/item-units/create']);
  }
  itemUnits=[
    { code: 'unit1', name: 'Unit 1', description: 'Description for Unit 1', itemsPerUnit: 10 },
    { code: 'unit2', name: 'Unit 2', description: 'Description for Unit 2', itemsPerUnit: 20 },
    { code: 'unit3', name: 'Unit 3', description: 'Description for Unit 3', itemsPerUnit: 30 },
  ];
}
