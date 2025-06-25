import { Component } from '@angular/core';
import { TableAction, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-stock-requisition',
  templateUrl: './stock-requisition.component.html',
  styleUrl: './stock-requisition.component.scss',
})
export class StockRequisitionComponent {
  stockRequisitionBreadCrumb = [
    {
      label: 'Stock',
      url: '/stock',
    },
    {
      label: 'Stock Requisition',
      url: '/stock/stock-requisition',
    },
  ];
  stockRequisitionColumns: TableColumn[] = [
    { field: 'requisitionNumber', header: 'Requisition Number' },
    { field: 'department', header: 'Department' },
    { field: 'status', header: 'Status' },
  ];
  stockRequisitionActions: TableAction[] = [
    {
      label: 'View',
      icon: 'fa fa-eye',
      action: 'View',
    },
    {
      label: 'Edit',
      icon: 'fa fa-edit',
      action: 'Edit',
    },
    {
      label: 'Delete',
      icon: 'fa fa-trash',
      action: 'Delete',
    },
  ];
}
