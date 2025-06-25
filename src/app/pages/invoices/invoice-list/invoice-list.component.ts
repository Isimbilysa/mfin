import { Component } from '@angular/core';
import { TableAction, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-invoice-list',
  templateUrl: './invoice-list.component.html',
  styleUrl: './invoice-list.component.scss'
})
export class InvoiceListComponent {
breadCrumbItems = [
  { label: 'Dashboard', url: '/' },
  { label: 'Invoices', url: '/invoices/list' },
]
invoiceColumns : TableColumn[] = [
  { field: 'invoiceNumber', header: 'Invoice No' },
  { field: 'invoiceDate', header: 'Invoice Date' },
  { field: 'amount', header: 'Amount' },
  { field: 'status', header: 'Status' },
]

  invoiceActions: TableAction[] = [
    { label: 'View', icon: 'eye', action: 'view' },
]
}
