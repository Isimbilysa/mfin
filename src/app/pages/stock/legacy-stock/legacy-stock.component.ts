import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TableColumn } from '@ifmis/ifmis-libs';

@Component({
  selector: 'app-legacy-stock',
  templateUrl: './legacy-stock.component.html',
  styleUrl: './legacy-stock.component.scss'
})
export class LegacyStockComponent {
  constructor(private router: Router) {}
  
  breadcrumbItems = [
    { label: 'Dashboard', url: '/' },
    { label: 'Legacy Stock', url: '/stock/legacy-stock' }
  ];
  
  // Toggle to show legacy stock items or stock details
  showStockDetails = false;
  
  // Original legacy stock columns
  legacyStockColumns = [
    { header: 'Created at', field: 'createdAt' },
    { header: 'Status', field: 'status' },
  ];
  
  // Stock items detail columns (from your image)
  stockItemsColumns: TableColumn[] = [
    { header: 'S/N', field: 'serialNumber' },
    { header: 'Code', field: 'code' },
    { header: 'Bin Card Name', field: 'binCardName' },
    { header: 'Classification', field: 'classification' },
    { header: 'Expenditure Name', field: 'expenditureName' },
    { header: 'Inventory Name', field: 'inventoryName' },
    { header: 'QTY', field: 'quantity' },
    { header: 'Unit', field: 'unit' }
  ];
  
  legacyStockItems = [
    { createdAt: '2023-10-01', status: 'InActive' },
    { createdAt: '2023-10-02', status: 'Inactive' },
    { createdAt: '2023-10-03', status: 'Active' }
  ];
  
  // Stock items data (from your image)
  stockItems = [
    {
      serialNumber: 1,
      code: '1500000000/C/PAIR/0001',
      binCardName: 'CHAMOISETTE',
      classification: 'Cleaning cloths or wipes',
      expenditureName: 'Stationery and Printing Consumables',
      inventoryName: 'Materials and Supplies',
      quantity: 0.0,
      unit: 'Pair'
    },
    {
      serialNumber: 2,
      code: '1500000000/BUC/PC/0001',
      binCardName: 'BUCKET',
      classification: 'General purpose cleaning kits',
      expenditureName: 'Cleaning and Maintenance of Premises consumables',
      inventoryName: 'Materials and Supplies',
      quantity: 4.0,
      unit: 'Piece'
    },
    {
      serialNumber: 3,
      code: '1500000000/TB/PAIR/0001',
      binCardName: 'Toilet brush',
      classification: 'Toilet brush and toilet brush',
      expenditureName: 'Cleaning and Maintenance of Premises consumables',
      inventoryName: 'Materials and Supplies',
      quantity: 12.0,
      unit: 'Pair'
    }
  ];
  
  legacyStockActions = [
    { label: 'View', icon: 'pi pi-eye', action: 'view' }
  ];

  addLegacyStock() {
    this.router.navigate(['/stock/legacy-stock/add']);
  }

  // Handle action clicks - toggle view when "View" is clicked
  onActionClicked(event: { action: string; item: any }) {
    console.log('Action clicked:', event.action, event.item);
    
    if (event.action === 'view') {
      this.showStockDetails = true;
      console.log('Viewing stock details for:', event.item);
    }
  }

  // Method to go back to legacy stock list
  goBackToList() {
    this.showStockDetails = false;
  }

  // Get current columns based on view mode
  getCurrentColumns() {
    return this.showStockDetails ? this.stockItemsColumns : this.legacyStockColumns;
  }

  // Get current items based on view mode - fix type issue
  getCurrentItems(): any[] {
    return this.showStockDetails ? this.stockItems : this.legacyStockItems;
  }

  // Get current actions based on view mode
  getCurrentActions() {
    return this.showStockDetails ? [] : this.legacyStockActions;
  }
}