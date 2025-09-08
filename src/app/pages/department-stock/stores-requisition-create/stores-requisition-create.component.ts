import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TableAction, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-stores-requisition-create',
  templateUrl: './stores-requisition-create.component.html',
  styleUrl: './stores-requisition-create.component.scss'
})
export class StoresRequisitionCreateComponent {
  
  constructor(private router: Router) {}

  breadCrumbItems = [
    { label: 'Department Management', url: '/' },
    { label: 'Requisition List', url: '/department-stock/list' },
    { label: 'Create Requisition', url: '/department-stock/stores-requisition-create' },
  ];

  itemOptions = [
    { value: '', label: 'Select Item Name' },
    { value: 'batteries', label: 'Rechargeable batteries' },
    { value: 'pens', label: 'Office Pens' },
    { value: 'paper', label: 'A4 Paper' },
    { value: 'stapler', label: 'Office Stapler' },
    { value: 'folders', label: 'File Folders' },
    { value: 'markers', label: 'Permanent Markers' },
    { value: 'clips', label: 'Paper Clips' }
  ];

  requestColumns: TableColumn[] = [
    { header: 'Item Name', field: 'itemName' },
    { header: 'Description / Specification', field: 'description' },
    { header: 'Quantity', field: 'quantity' }
  ];

  requestActions: TableAction[] = [
    { label: 'Edit', icon: 'fas fa-edit', action: 'edit' },
    { label: 'Remove', icon: 'fas fa-trash', action: 'remove' }
  ];

  
  requestItems = [
    {
      itemName: 'Rechargeable batteries',
      description: 'Testing',
      quantity: 2
    }
  ];

  // Form data properties
  selectedItem: string = '';
  quantity: number = 0;
  description: string = '';

  onBack() {
    window.history.back();
  }

  onAddItem() {
    // Get values from form inputs (same as before)
    const itemNameElement = document.querySelector('select') as HTMLSelectElement;
    const quantityElement = document.querySelector('input[type="number"]') as HTMLInputElement;
    const descriptionElement = document.querySelector('textarea') as HTMLTextAreaElement;

    const selectedItemValue = itemNameElement?.value || this.selectedItem;
    const quantityValue = quantityElement?.value ? parseInt(quantityElement.value) : this.quantity;
    const descriptionValue = descriptionElement?.value || this.description;

    if (selectedItemValue && quantityValue && descriptionValue) {
      // Find the label for the selected item
      const selectedOption = this.itemOptions.find(option => option.value === selectedItemValue);
      const itemLabel = selectedOption ? selectedOption.label : selectedItemValue;

      const newItem = {
        itemName: itemLabel,
        description: descriptionValue,
        quantity: quantityValue
      };
      
      this.requestItems.push(newItem);
      
      // Clear form inputs
      if (itemNameElement) itemNameElement.value = '';
      if (quantityElement) quantityElement.value = '';
      if (descriptionElement) descriptionElement.value = '';
      
      // Clear component properties
      this.selectedItem = '';
      this.quantity = 0;
      this.description = '';
      
      console.log('Item added to requisition:', newItem);
      console.log('Current request items:', this.requestItems);
    } else {
      alert('Please fill all required fields before adding an item.');
    }
  }

  onSubmit() {
    const dateElement = document.querySelector('input[type="date"]') as HTMLInputElement;
    const locationElement = document.querySelector('input[type="text"]') as HTMLInputElement;
    const purposeElement = document.querySelectorAll('textarea')[0] as HTMLTextAreaElement;

    const formData = {
      preferredDeliveryDate: dateElement?.value,
      deliveryLocation: locationElement?.value,
      purpose: purposeElement?.value,
      requestItems: this.requestItems
    };

    if (this.requestItems.length > 0 && formData.deliveryLocation && formData.purpose) {
      console.log('Submitting requisition:', formData);
      alert('Requisition submitted successfully!');
    } else {
      alert('Please fill all required fields and add at least one item to the requisition.');
    }
  }

  
  onActionClicked(event: { action: string; item: any }) {
    console.log('Action clicked:', event.action, event.item);
    
    if (event.action === 'edit') {
      this.editItem(event.item);
      console.log('Editing item:', event.item);
    } else if (event.action === 'remove') {
      this.removeItem(event.item);
      console.log('Removing item:', event.item);
    }
  }

  editItem(item: any) {
    
    const option = this.itemOptions.find(opt => opt.label === item.itemName);
    
    
    this.selectedItem = option ? option.value : '';
    this.quantity = item.quantity;
    this.description = item.description;
    
    
    const itemNameElement = document.querySelector('select') as HTMLSelectElement;
    const quantityElement = document.querySelector('input[type="number"]') as HTMLInputElement;
    const descriptionElement = document.querySelector('textarea') as HTMLTextAreaElement;
    
    if (itemNameElement) itemNameElement.value = this.selectedItem;
    if (quantityElement) quantityElement.value = this.quantity.toString();
    if (descriptionElement) descriptionElement.value = this.description;
    
    
    this.removeItem(item);
  }

  removeItem(item: any) {
    const index = this.requestItems.findIndex(reqItem => 
      reqItem.itemName === item.itemName && 
      reqItem.description === item.description && 
      reqItem.quantity === item.quantity
    );
    
    if (index > -1) {
      this.requestItems.splice(index, 1);
      console.log('Item removed. Current items:', this.requestItems);
    }
  }
}