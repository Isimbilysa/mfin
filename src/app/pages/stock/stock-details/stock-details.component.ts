import { Component } from '@angular/core';
import { TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-stock-details',
  templateUrl: './stock-details.component.html',
  styleUrl: './stock-details.component.scss'
})
export class StockDetailsComponent {
StockDetailsBreadCrumb = [
    { label: 'Dashboard', url: '/' },
    { label: 'Stock', url: '/stock/items' },
    { label: 'Stock Details', url: '/stock/items/details' }
  ];
  stockColumns: TableColumn[] = [
    { header: 'Tag Number', field: 'itemName' },
    { header: 'Serial Number', field: 'itemCode' },
    { header: 'Description', field: 'stockQty' },
    { header: 'Stock state', field: 'requisiteQty' },
    { header: 'Manufactured date', field: 'issuedQty' },
    { header: 'Expiration date', field: 'issuedQty' },

  ];
}
