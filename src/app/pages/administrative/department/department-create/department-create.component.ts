import { Component } from '@angular/core';

@Component({
  selector: 'app-department-create',
  templateUrl: './department-create.component.html',
  styleUrl: './department-create.component.scss'
})
export class DepartmentCreateComponent {
breadCrumbItems = [
  { label: 'Dashboard', url: '/dashboard/' },
  { label: 'Departments', url: '/administrative/department' },
  { label: 'Create Department', url: '/administrative/department/create' },];
  onBack() {
    // Logic to navigate back to the department list
    console.log('Back button clicked');
  window.history.back();
   }
}
