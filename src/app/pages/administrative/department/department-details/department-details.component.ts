import { Component } from '@angular/core';

@Component({
  selector: 'app-department-details',
  templateUrl: './department-details.component.html',
  styleUrl: './department-details.component.scss'
})
export class DepartmentDetailsComponent {
departmentDetailsBreadCrumb = [
  { label: 'Dashboard', url: '/dashboard/' },
  { label: 'Departments', url: '/administrative/department' },
  { label: 'Department Details', url: '/administrative/department/details' }
];
department = {
  departmentNumber: 'DPT/1203000000/20250602094856/1',
  costCenterCode: '1203000000',
  email: 'maurice.senzeyi@example.com',
  departmentName: 'Finance',
  headOfDepartment: 'maurice.senzeyi',
  description: 'A new department'
};


}
