import { Component } from '@angular/core';
import { BreadCrumbItem, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-receipt-notes',
  templateUrl: './receipt-notes.component.html',
  styleUrl: './receipt-notes.component.scss'
})
export class ReceiptNotesComponent {
receiptNoteBreadCrumb:BreadCrumbItem[]=[
  { label: 'Dashboard', url: '/' }, 
  { label: 'Receipt Note', url: '/recieve-inventory/receiptNote' },]
  receiptNoteColumns : TableColumn[] = [
    { header: 'GRN Number', field: 'grnNumber' },
    { header: 'Commitment Number', field: 'cmmtntNumber' },
    { header: 'Commitment Amount', field: 'cmmtntAmount' },
    { header: 'Cost Center', field: 'costCenter' },
    { header: 'Delivery Date', field: 'deliveryDate' },
    { header: 'Status', field: 'status' },
  ]
  isLoading :any = false;
}
