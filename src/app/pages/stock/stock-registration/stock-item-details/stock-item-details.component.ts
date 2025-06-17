import { Component } from '@angular/core';
import { TableAction, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-stock-item-details',
  templateUrl: './stock-item-details.component.html',
  styleUrl: './stock-item-details.component.scss'
})
export class StockItemDetailsComponent {
  stockItemDetailsBreadCrumb = [
    {
      label: 'Stock',
      url: '/stock',
    },
    {
      label: 'Stock Registration',
      url: '/stock/stock-registration',
    },
    {
      label: 'Item Details',
      url: '/stock/stock-registration/details/item-details',
    },
  ];
  stockItemsColumns : TableColumn[] = [
    { field: 'Code', header: 'Serial Number' },
    {field: 'barcode', header: 'Barcode/ Package Label'},
    { field: 'description', header: 'Description' },
    {field: 'status', header: 'Status'},
    ]
  stockItemsActions : TableAction[] = [
    { label: 'Edit', icon: 'edit', action: 'edit' },
    { label: 'Delete', icon: 'delete', action: 'delete' },
  ]
  stockItems = [
    {
      Code: 'SN001',
      barcode: '1234567890123',
      description: 'Item A - Description',
      status: 'Active',
    },
    {
      Code: 'SN002',
      barcode: '9876543210987',
      description: 'Item B - Description',
      status: 'Inactive',
    },
  ];
}
