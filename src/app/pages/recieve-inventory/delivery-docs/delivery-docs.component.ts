import { Component } from '@angular/core';
import { TableAction, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-delivery-docs',
  templateUrl: './delivery-docs.component.html',
  styleUrl: './delivery-docs.component.scss'
})
export class DeliveryDocsComponent {
deliveryDocsBreadCrumb = [
    { label: 'Dashboard', url: '/dashboard/' },
    { label: 'Delivery Note', url: '/recieve-inventory/deliveryNote' },
    { label: 'Delivery Documents', url: '/recieve-inventory/deliveryNote/delivery-docs' }]
  deliveryDocsColumns: TableColumn[] = [
    { header: 'Name', field: 'name' },
    { header: 'Description', field: 'description' },
  ]  
  deliveryDocs=[
    { name: 'Item A - 100 units', description: 'Description for Item A', price: 500, status: 'Received' },
    { name: 'Item B - 50 units', description: 'Description for Item B', price: 300, status: 'Pending' },
    { name: 'Item C - 200 units', description: 'Description for Item C', price: 1000, status: 'Received' }
  ]
  deliveryDocsActions: TableAction[] = [
    { label: 'View', icon: 'pi pi-eye', action: 'view' },
    { label: 'Download', icon: 'pi pi-download', action: 'download' }
  ];
}
