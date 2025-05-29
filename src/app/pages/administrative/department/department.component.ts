import { Component } from '@angular/core';
import { TableAction, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-department',
  templateUrl: './department.component.html',
  styleUrl: './department.component.scss'
})
export class DepartmentComponent {
departmentBreadCrumb = [
  { label: 'Dashboard', url: '/dashboard/' },
  { label: 'Departments', url: '/administrative/department' },]
  departmentColumns: TableColumn[] = [
    { field: 'departmentName', header: 'Department Name' },
    { field: 'code', header: 'Code' },
    { field: 'description', header: 'Description' },
    { field: 'status', header: 'Status' },
  ];
  departmentActions: TableAction[] = [
    { label: 'View', icon: 'fa fa-eye', action: 'View' },
  ];
}
