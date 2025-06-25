import { Component } from '@angular/core';

@Component({
  selector: 'app-bin-card-create',
  
  templateUrl: './bin-card-create.component.html',
  styleUrl: './bin-card-create.component.scss'
})
export class BinCardCreateComponent {
breadCrumbItems = [
  { label: 'Dashboard', url: '/' }, 
  { label: 'Create Bin Card', url: '/stock/bin-cards/create' },]
  onBack() {
    window.history.back();
  }
}
