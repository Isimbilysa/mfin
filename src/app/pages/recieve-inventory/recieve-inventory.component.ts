import { Component } from '@angular/core';
import { TableAction, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-recieve-inventory',
  templateUrl: './recieve-inventory.component.html',
  styleUrl: './recieve-inventory.component.scss'
})
export class RecieveInventoryComponent {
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
    {label:'View',icon:'pi pi-eye',action:'view'},
    {label:'View',icon:'pi pi-eye',action:'view'},

  ]
}
