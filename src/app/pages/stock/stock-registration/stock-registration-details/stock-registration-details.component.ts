import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TableAction, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-stock-registration-details',
  templateUrl: './stock-registration-details.component.html',
  styleUrl: './stock-registration-details.component.scss'
})
export class StockRegistrationDetailsComponent {
  constructor(private router: Router) {}
  StockRegistrationBreadCrumb = [
    {
      label: 'Stock',
      url: '/stock',
    },
    {
      label: 'Stock Registration',
      url: '/stock/stock-registration',
    },
    {
      label: 'Receive Item',
      url: '/stock/stock-registration/details',
    },
  ];

  stockRegistrationColumns :TableColumn[] = [
    { field: 'Code', header: 'Code' },
    { field: 'Name', header: 'Name' },
    { field: 'Current QTY', header: 'Current QTY' },
    { field: 'Untagged QTY', header: 'Untagged QTY' },
  ];
  stockRegistrationActions : TableAction[]=[
    {
      label: 'Register Stock Item',
      icon: 'fa fa-eye',
      action: 'register',
    },
  ]
  stockRegistrationItems = [
    {
      Code: 'ITM001',
      Name: 'Item A',
      'Current QTY': 100,
      'Untagged QTY': 50,
    },
    {
      Code: 'ITM002',
      Name: 'Item B',
      'Current QTY': 200,
      'Untagged QTY': 150,
    },
  ];
  onActionClicked(event: { action: string; item: any }) {
    console.log('Action clicked:', event.action, 'on item:', event.item);
    if (event.action === 'register') {
      console.log('Registering stock item for:', event.item);
      this.router.navigate([
        '/stock/stock-registration/details/item-details',])
    }
  }
}
