import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TableAction, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-recieve-inventory',
  templateUrl: './recieve-inventory.component.html',
  styleUrl: './recieve-inventory.component.scss'
})
export class RecieveInventoryComponent {
  constructor(private route: Router) {}
  breadCrumbItems = [
    { label: 'Dashboard', url: '/' }, 
    { label: 'Delivery Note', url: '/recieve-inventory/deliveryNote' },
   ]
  deliveryNoteColumns :TableColumn[]=[
    {header:'Delivery Note',field:'deliveryNote'},
    {header:'Supplier Id ',field:'supplier'},
    {header:'Delivery Note Amount',field:'deliveryNoteDate'},
    {header:'Stage',field:'state'},
    {header:'Status',field:'status'},

  ]
  deliveryNoteActions:TableAction[]=[
    {label:'Review',icon:'pi pi-eye',action:'Review'},
    {label:'View',icon:'pi pi-eye',action:'view'},

  ]
   onActionClicked(event: { action: string; item: any }) {
    console.log('Action clicked:', event.action, 'Review', event.item);
    if (event.action === 'Review') {
      this.route.navigate([
        '/recieve-inventory/deliveryNote/delivery-info',
      ]);
      console.log('Viewing department:', event.item);
    }
    else if (event.action === 'view') {
      this.route.navigate([
        '/recieve-inventory/deliveryNote/details',
      ]);
      console.log('Viewing delivery note:', event.item);
    }
  }
  deliveryNotes=[
    {
      deliveryNote: 'DN001',
      supplier: 'Supplier A',
      deliveryNoteDate: '2023-10-01',
      state: 'In Transit',
      status: 'Pending'
    },
    {
      deliveryNote: 'DN002',
      supplier: 'Supplier B',
      deliveryNoteDate: '2023-10-02',
      state: 'Delivered',
      status: 'Completed'
    }
  ]
}
