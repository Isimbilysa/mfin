import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TableAction, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-department',
  templateUrl: './department.component.html',
  styleUrl: './department.component.scss',
})
export class DepartmentComponent {
  constructor(private route: Router) {}

  // Breadcrumb for the department page
  departmentBreadCrumb = [
    { label: 'Dashboard', url: '/dashboard/' },
    { label: 'Departments', url: '/administrative/department' },
  ];
  departmentColumns: TableColumn[] = [
    { field: 'departmentName', header: 'Department Name' },
    { field: 'code', header: 'Code' },
    { field: 'description', header: 'Description' },
    { field: 'status', header: 'Status' },
  ];
  departmentActions: TableAction[] = [
    { label: 'View details', icon: 'fa fa-eye', action: 'view details' },
  ];
  onCreateDepartment() {
    console.log('Create Department button clicked');
    this.route.navigate(['/administrative/department/create']);
  }
  onActionClicked(event: { action: string; item: any }) {
    console.log('Action clicked:', event.action, 'view details', event.item);
    if (event.action === 'view details') {
      this.route.navigate([
        '/administrative/department/details',
      ]);
      console.log('Viewing department:', event.item);
    }
  }
  departmentItems = [
    {
      departmentName: 'Human Resources',
      code: 'HR001',
      description: 'Handles employee relations',
      status: 'Active',
    },
  ];
}
