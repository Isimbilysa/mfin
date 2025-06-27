import { Component } from '@angular/core';

@Component({
  selector: 'app-assign-items',
  templateUrl: './assign-items.component.html',
  styleUrl: './assign-items.component.scss'
})
export class AssignItemsComponent {
  assignItemsBreadCrumb = [
    { label: 'Dashboard', url: '/dashboard/' },
    { label: 'Cost Center', url: '/administrative/cost-centers' },
    { label: 'Assign Items', url: '/administrative/cost-centers/assign-items' }
  ];
cancelChanges() {
throw new Error('Method not implemented.');
}
saveChanges() {
throw new Error('Method not implemented.');
}
 selectedAssigned: string[] = []; 
  moveToAvailable() {
    this.selectedAssigned.forEach((role: string) => {
      this.assignedRoles = this.assignedRoles.filter(r => r !== role);
      this.availableRoles.push(role);
    });
    this.selectedAssigned = [];
  }
  moveToAssigned() {
    this.selectedAvailable.forEach(role => {
      this.availableRoles = this.availableRoles.filter(r => r !== role);
      this.assignedRoles.push(role);
    });
    this.selectedAvailable = [];
  }
  toggleSelection(role: string, list: 'available' | 'assigned') {
    const selectedList = list === 'available' ? this.selectedAvailable : this.selectedAssigned;
    const index = selectedList.indexOf(role);
    if (index > -1) selectedList.splice(index, 1);
    else selectedList.push(role);
  }
  
  availableRoles: string[] = [
    'Help Desk Support Level 2 (Support Level 2)',
    'Help Desk User (User)',
    'Help Desk Support Level 1 (Support Level 1)'
  ];
  assignedRoles: string[] = [
    'Help Desk Administrator (Administrator)'
  ];
    selectedAvailable: string[] = [];
}
