import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TableAction, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-bin-cards',
  templateUrl: './bin-cards.component.html',
  styleUrl: './bin-cards.component.scss',
})
export class BinCardsComponent {
  constructor(private router: Router) {}
  binCardBreadCrumb = [
    { label: 'Dashboard', url: '/' },
    { label: 'Bin Cards', url: 'stock/bin-cards' },
  ];
  binCardColumns: TableColumn[] = [
    { header: 'Code', field: 'itemName' },
    { header: 'Bin Card Name', field: 'itemCode' },
    { header: 'Classification', field: 'itemCode' },
    { header: 'Expenditure Name', field: 'itemCode' },
    { header: 'Inventory Name', field: 'itemCode' },
    { header: 'QTY', field: 'itemCode' },
    { header: 'Unit', field: 'itemCode' },
  ];
  binCardActions: TableAction[] = [
    { label: 'Edit', icon: 'edit', action: 'edit' },
  ];
  onCreateBinCard() {
    this.router.navigate(['stock/bin-cards/create']);
  }
}
