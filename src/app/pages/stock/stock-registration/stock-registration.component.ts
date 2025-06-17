import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TableAction, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-stock-registration',
  templateUrl: './stock-registration.component.html',
  styleUrl: './stock-registration.component.scss',
})
export class StockRegistrationComponent {
  constructor(private router: Router) {}
  stockRegistrationBreadCrumb = [
    {
      label: 'Stock',
      url: '/stock',
    },
    {
      label: 'Stock Registration',
      url: '/stock/stock-registration',
    },
  ];
  stockRegistrationColumns: TableColumn[] = [
    { field: 'deliveryNoteNumber', header: 'Delivery Note Number' },
    { field: 'deliveryDate', header: 'Delivery Date' },
    { field: 'receiptAmount', header: 'Receipt Amount' },
    { field: 'receivedDate', header: 'Received Date' },
    { field: 'status', header: 'Status' },
  ];
  stockRegistrationActions: TableAction[] = [
    {
      label: 'View details',
      icon: 'fa fa-eye',
      action: 'View',
    },
  ];
  stockRegistrationItems= [
    {
      deliveryNoteNumber: '123456',
      deliveryDate: '2022-01-01',
      receiptAmount: '1000',
      receivedDate: '2022-01-02',
      status: 'Received',
    },
    {
      deliveryNoteNumber: '789012',
      deliveryDate: '2022-02-01',
      receiptAmount: '2000',
      receivedDate: '2022-02-02',
      status: 'Pending',
    },
  ]
  onActionClicked(event: { action: string; item: any }) {
    console.log('Action clicked:', event.action, 'on item:', event.item);
    if (event.action === 'View') {
      // Navigate to the details page or perform any other action
      console.log('Viewing details for:', event.item);
      this.router.navigate([
        '/stock/stock-registration/details',])  

    }
  }
}
