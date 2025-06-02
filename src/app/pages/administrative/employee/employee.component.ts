import { Component } from '@angular/core';
import { TableAction, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-employee',
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.scss'
})
export class EmployeeComponent {
employeeBreadCrumb=[
  {
    label: 'Dashboard',
    url: '/dashboard/'
  },
  {
    label: 'Employee',
    url: '/administrative/employee'
  }
]
  employeeColumns:TableColumn[] = [
    { field: 'firstName', header: 'First Name', type: 'text' },
    { field: 'lastName', header: 'Last Name', type: 'text' },
    { field: 'phone', header: 'Phone', type: 'text' },
    { field: 'nid', header: 'NID', type: 'text' },

    { field: 'email', header: 'Email', type: 'text' },
  ]
  employeeActions: TableAction[] = [
    { label: 'Edit', icon: 'pi pi-pencil', action: 'edit' },
  ]
}
