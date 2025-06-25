import { Component } from '@angular/core';
import { TableAction, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-delivery-info',
  templateUrl: './delivery-info.component.html',
  styleUrl: './delivery-info.component.scss'
})
export class DeliveryInfoComponent {
breadCrumbItems = [
    { label: 'Dashboard', url: '/' },
    { label: 'Delivery Note', url: '/recieve-inventory/deliveryNote' },
    { label: 'Delivery Info', url: '/recieve-inventory/deliveryNote/delivery-info' }
  ];
  deliveryInfoColumns: TableColumn[] = [
    { header: 'Specification/Description', field: 'itemName' },
    {header:'Price',field:'price'},
    {header:'Status',field:'status'},
  ];
}
