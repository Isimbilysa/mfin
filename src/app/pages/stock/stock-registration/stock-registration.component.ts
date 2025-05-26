import { Component } from '@angular/core';
import { TableAction, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-stock-registration',
  templateUrl: './stock-registration.component.html',
  styleUrl: './stock-registration.component.scss'
})
export class StockRegistrationComponent {
stockRegistrationBreadCrumb=[
  {
    label: 'Stock',
    url: '/stock'
  },
  {
    label: 'Stock Registration',
    url: '/stock/stock-registration'
  }
]
stockRegistrationColumns :TableColumn[] = [
  
]
stockRegistrationActions : TableAction[]=[]
}
