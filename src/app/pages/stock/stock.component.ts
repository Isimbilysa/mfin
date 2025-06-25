import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TableAction, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-stock',
  templateUrl: './stock.component.html',
  styleUrl: './stock.component.scss',
})
export class StockComponent {
  constructor(private route: Router) {}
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
  stockItems=[
    { itemName: 'Item 1', itemCode: 'Code 1', stockQty: 10, requisiteQty: 5, issuedQty: 3 },
  ]
  onActionClicked(event: { action: string; item: any }) {
    console.log('Action clicked:', event.action, 'Item:', event.item);
    if (event.action === 'view') {
      this.route.navigate(['/stock/items/details'])
      // Navigate to the stock details page or perform any other action
      console.log('Viewing item details:', event.item);
    }
  }

}
