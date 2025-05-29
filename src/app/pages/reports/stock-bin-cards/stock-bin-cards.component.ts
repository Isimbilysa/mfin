import { Component } from '@angular/core';
import { TableAction, TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-stock-bin-cards',
  templateUrl: './stock-bin-cards.component.html',
  styleUrl: './stock-bin-cards.component.scss'
})
export class StockBinCardsComponent {
  stockBreadCrumbItems = [
    { label: 'Dashboard', url: '/' },
    { label: 'Stock Bin Cards', url: '/reports/stock-bin-cards' },
  ];

  StockBinColumns: TableColumn[] = [
    { field: 'name', header: 'Name' },
    { field: 'description', header: 'Description' },
    { field: 'status', header: 'Status' },
  ];

  StockBinActions: TableAction[] = [
    { label: 'View', icon: 'pi pi-eye', action: 'view' },
  ];

  // First dropdown
  dropdownItems = [
    { id: 1, name: 'Option One' },
    { id: 2, name: 'Option Two' },
  ];
  isLoading = false;
  isDisabled = false;
  hasMoreItems = true;

  // ✅ Second dropdown
  dropdownItems2 = [
    { id: 101, name: 'Second Option A' },
    { id: 102, name: 'Second Option B' },
  ];
  isLoading2 = false;
  isDisabled2 = false;
  hasMoreItems2 = true;
  selectedItem2: any = null;

  // First dropdown handlers
  onSelectionChange(selectedItem: any) {
    console.log('Selected (Dropdown 1):', selectedItem);
  }

  onSearchTextChanged(searchTerm: string) {
    console.log('Searching (Dropdown 1) for:', searchTerm);
    // Optional: Filter dropdownItems
  }

  onLoadMoreItems() {
    console.log('Load more triggered (Dropdown 1)...');
    // Append more items to dropdownItems
  }

  onDropdownOpened() {
    console.log('Dropdown 1 opened');
  }

  onDropdownClosed() {
    console.log('Dropdown 1 closed');
  }

  // ✅ Second dropdown handlers
  onSecondSelectionChange(selectedItem: any) {
    console.log('Selected (Dropdown 2):', selectedItem);
    this.selectedItem2 = selectedItem;
  }

  onSecondSearchTextChanged(searchTerm: string) {
    console.log('Searching (Dropdown 2) for:', searchTerm);
    // Optional: Filter dropdownItems2
  }

  onLoadMoreItems2() {
    console.log('Load more triggered (Dropdown 2)...');
    // Append more items to dropdownItems2
  }

  onSecondDropdownOpened() {
    console.log('Dropdown 2 opened');
  }

  onSecondDropdownClosed() {
    console.log('Dropdown 2 closed');
  }

  // Button click handler
  onSearch() {
    console.log('Search button clicked');
    console.log('Dropdown 1 value:', this.dropdownItems);
    console.log('Dropdown 2 selected:', this.selectedItem2);
  }
}
