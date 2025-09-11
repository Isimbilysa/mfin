import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { TableColumn } from '@ifmis/ifmis-libs';

export interface LegacyStockItem {
  createdAt: string;
  status: string;
}

export interface AvailableItem {
  serialNumber: number;
  code: string;
  binCardName: string;
  classification: string;
  expenditureName: string;
  inventoryName: string;
  quantity: number;
  unit: string;
}

export interface BatchItem {
  serialNumber: number;
  referenceNumber: string;
  code: string;
  binCardName: string;
  classification: string;
  expenditureName: string;
  inventoryName: string;
  currentQty: number;
  unit: string;
}

export interface UploadItem {
  serialNumber: number;
  barcode: string;
  acquisitionDate: string;
  unitPrice: string;
  description: string;
  currentQTY: number;
}

export interface DocumentItem {
  serialNumber: number;
  documentType: string;
  documentSource: string;
  required: string;
  documentName: string;
  action: string;
}

export enum ViewState {
  LIST = 'list',
  ITEM_SELECTION = 'itemSelection',
  BATCH_CREATION = 'batchCreation',
  DOCUMENT_UPLOAD = 'documentUpload',
  DOCUMENT_MANAGEMENT = 'documentManagement'
}

@Injectable({
  providedIn: 'root'
})
export class LegacyStockService {
  
  // State management
  private currentViewSubject = new BehaviorSubject<ViewState>(ViewState.LIST);
  private selectedItemsSubject = new BehaviorSubject<AvailableItem[]>([]);
  private batchItemsSubject = new BehaviorSubject<BatchItem[]>([]);
  
  public currentView$ = this.currentViewSubject.asObservable();
  public selectedItems$ = this.selectedItemsSubject.asObservable();
  public batchItems$ = this.batchItemsSubject.asObservable();

  // Static data (in real app, these would come from APIs)
  private legacyStockItems: LegacyStockItem[] = [
    { createdAt: '2023-10-01', status: 'InActive' },
    { createdAt: '2023-10-02', status: 'Inactive' },
    { createdAt: '2023-10-03', status: 'Active' }
  ];

  private availableItems: AvailableItem[] = [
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

  private uploadItems: UploadItem[] = [
    {
      serialNumber: 1,
      barcode: 'PC-001-001',
      acquisitionDate: '2025-03-15',
      unitPrice: '300 FRW',
      description: 'Testing',
      currentQTY: 2
    },
    {
      serialNumber: 2,
      barcode: 'PC-001-002',
      acquisitionDate: '2025-03-15',
      unitPrice: '300 FRW',
      description: 'Testing',
      currentQTY: 2
    }
  ];

  private documentItems: DocumentItem[] = [
    {
      serialNumber: 1,
      documentType: 'Stock Take Report',
      documentSource: 'UPLOAD',
      required: 'true',
      documentName: '',
      action: 'manage'
    }
  ];

  // Getters for data
  getLegacyStockItems(): LegacyStockItem[] {
    return [...this.legacyStockItems];
  }

  getAvailableItems(): AvailableItem[] {
    return [...this.availableItems];
  }

  getUploadItems(): UploadItem[] {
    return [...this.uploadItems];
  }

  getDocumentItems(): DocumentItem[] {
    return [...this.documentItems];
  }

  // State management methods
  setCurrentView(view: ViewState): void {
    this.currentViewSubject.next(view);
  }

  getCurrentView(): ViewState {
    return this.currentViewSubject.value;
  }

  setSelectedItems(items: AvailableItem[]): void {
    this.selectedItemsSubject.next([...items]);
  }

  getSelectedItems(): AvailableItem[] {
    return this.selectedItemsSubject.value;
  }

  addSelectedItem(item: AvailableItem): void {
    const current = this.selectedItemsSubject.value;
    const exists = current.find(i => i.code === item.code);
    if (!exists) {
      this.selectedItemsSubject.next([...current, item]);
    }
  }

  removeSelectedItem(item: AvailableItem): void {
    const current = this.selectedItemsSubject.value;
    const filtered = current.filter(i => i.code !== item.code);
    this.selectedItemsSubject.next(filtered);
  }

  isItemSelected(item: AvailableItem): boolean {
    return this.selectedItemsSubject.value.some(i => i.code === item.code);
  }

  createBatchFromSelectedItems(): void {
    const selectedItems = this.selectedItemsSubject.value;
    const batchItems: BatchItem[] = selectedItems.map((item, index) => ({
      serialNumber: index + 1,
      referenceNumber: '',
      code: item.code,
      binCardName: item.binCardName,
      classification: item.classification,
      expenditureName: item.expenditureName,
      inventoryName: item.inventoryName,
      currentQty: item.quantity,
      unit: item.unit
    }));
    
    this.batchItemsSubject.next(batchItems);
  }

  getBatchItems(): BatchItem[] {
    return this.batchItemsSubject.value;
  }

  // Navigation methods
  navigateToItemSelection(): void {
    this.setCurrentView(ViewState.ITEM_SELECTION);
  }

  navigateToBatchCreation(): void {
    this.createBatchFromSelectedItems();
    this.setCurrentView(ViewState.BATCH_CREATION);
  }

  navigateToDocumentUpload(): void {
    this.setCurrentView(ViewState.DOCUMENT_UPLOAD);
  }

  navigateToDocumentManagement(): void {
    this.setCurrentView(ViewState.DOCUMENT_MANAGEMENT);
  }

  navigateToList(): void {
    this.setCurrentView(ViewState.LIST);
    // Reset state when going back to list
    this.selectedItemsSubject.next([]);
    this.batchItemsSubject.next([]);
  }

  navigateBackToBatchCreation(): void {
    this.setCurrentView(ViewState.BATCH_CREATION);
  }

  // Business logic methods
  submitBatch(): boolean {
    try {
      console.log('Submitting batch:', this.batchItemsSubject.value);
      // Add API call here
      return true;
    } catch (error) {
      console.error('Error submitting batch:', error);
      return false;
    }
  }

  uploadDocuments(files: FileList): boolean {
    try {
      console.log('Uploading documents:', files);
      // Add file upload API call here
      return true;
    } catch (error) {
      console.error('Error uploading documents:', error);
      return false;
    }
  }
  updateDocument(updatedDoc: DocumentItem): void {
  const index = this.documentItems.findIndex(d => d.serialNumber === updatedDoc.serialNumber);
  if (index !== -1) {
    this.documentItems[index] = { ...updatedDoc };
  }
}
}