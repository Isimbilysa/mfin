import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TableAction, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-department-stock',

  templateUrl: './department-stock.component.html',
  styleUrl: './department-stock.component.scss'
})
export class DepartmentStockComponent {
departStockBreadCrumb =[
  { label: 'Dashboard', url: '/' },
  { label: 'Department Stock', url: '/department-stock/list' },
]
requisitionColumns: TableColumn[]=[
  {header:"Requisition Number", field:"requisitionNumber"},
  {header:"Department", field:"requisitionNumber"},
    {header:"Status", field:"requisitionNumber"},
    

]
requisitionActions: TableAction[]=[
  {label:"View", action:"view"},
]
constructor(private router: Router) {}
onCreateRequisition(){
  this.router.navigate(['/department-stock/stores-requisition-create'])
}
}
