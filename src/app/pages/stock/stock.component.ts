import { Component } from '@angular/core';
import { TableAction, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-stock',
  templateUrl: './stock.component.html',
  styleUrl: './stock.component.scss',
})
export class StockComponent {
  stockBreadCrumb = [
    { label: 'Dashboard', url: '/' },
    { label: 'Stock', url: '/stock/items' },
  ];
  stockColumns: TableColumn[] = [
    { header: 'Item Classification', field: 'itemName' },
    { header: 'Classification Code', field: 'itemCode' },
    { header: 'Stock QTY', field: 'itemCode' },
    { header: 'Requisite QTY', field: 'itemCode' },
    { header: 'Issued QTY', field: 'itemCode' },
  ];
  stockActions: TableAction[] = [
    { label: 'View', icon: 'pi pi-eye', action: 'view' },
  ];
}
