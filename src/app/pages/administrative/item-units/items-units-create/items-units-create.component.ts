import { Component } from '@angular/core';

@Component({
  selector: 'app-items-units-create',
  templateUrl: './items-units-create.component.html',
  styleUrl: './items-units-create.component.scss'
})
export class ItemsUnitsCreateComponent {
breadCrumbItems= [
  { label: 'Dashboard', url: '/dashboard/' }, 
  { label: 'Item Units', url: '/administrative/item-units' },
  { label: 'Create Item Unit' ,url: '/administrative/item-units/create'},];
  onBack() {
    console.log('Navigate back to item units list');
    window.history.back(); 
  }
}
