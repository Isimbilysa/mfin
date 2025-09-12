// legacy-stock.service.ts - Complete Service with All Required Interfaces

import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export enum ViewState {
  ITEM_SELECTION = 'ITEM_SELECTION',
  BATCH_CREATION = 'BATCH_CREATION',
  DOCUMENT_UPLOAD = 'DOCUMENT_UPLOAD',
  DOCUMENT_MANAGEMENT = 'DOCUMENT_MANAGEMENT',
  LIST = 'LIST' // Added missing LIST state
}

export interface BatchItem {
  id?: string;
  referenceNumber: string;
  code: string;
  binCardName: string;
  classification: string;
  expenditureName: string;
  inventoryName: string;
  currentQty: number;
  unit: string;
  status?: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED' | 'REJECTED';
  value?: number;
  acquisitionDate?: string;
  unitPrice?: number;
  description?: string;
  barcode?: string;
  createdDate?: string;
  modifiedDate?: string;
}

export interface UploadItem {
  serialNumber: number;
  barcode: string;
  acquisitionDate: string;
  unitPrice: number;
  description: string;
  currentQTY: number;
  status?: string;
}

export interface DownloadableDocument {
  id: string;
  documentName: string;
  documentType: string;
  uploadDate: string;
  fileSize: number;
  status: string;
  documentSource?: string;
  required?: boolean;
}

// Added missing interfaces for other components
export interface AvailableItem {
  id: string;
  code: string;
  name: string;
  classification: string;
  unitOfMeasure: string;
  availableQuantity: number;
  selected?: boolean;
}

export interface DocumentItem {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadDate: string;
  status: string;
}

export interface LegacyStockItem {
  id: string;
  batchNumber: string;
  status: string;
  createdDate: string;
  itemCount: number;
  totalValue: number;
}

@Injectable({
  providedIn: 'root'
})
export class LegacyStockService {
  
  private batchItemsSubject = new BehaviorSubject<BatchItem[]>([]);
  public batchItems$ = this.batchItemsSubject.asObservable();
  
  private currentViewSubject = new BehaviorSubject<ViewState>(ViewState.LIST);
  public currentView$ = this.currentViewSubject.asObservable();

  // Added missing observables
  private selectedItemsSubject = new BehaviorSubject<AvailableItem[]>([]);
  public selectedItems$ = this.selectedItemsSubject.asObservable();

  constructor() {
    this.initializeSampleData();
  }

  private initializeSampleData(): void {
    const sampleItems: BatchItem[] = [
      {
        id: '1',
        referenceNumber: 'REF-001',
        code: '1500000000/TB/PAIR/0001',
        binCardName: 'Toilet brush',
        classification: 'Toilet brush and toilet brush holder',
        expenditureName: 'Cleaning and Maintenance of Premises consumables',
        inventoryName: 'Materials and Supplies',
        currentQty: 12.0,
        unit: 'Pair',
        status: 'PENDING',
        value: 1200,
        unitPrice: 300,
        acquisitionDate: '2025-03-15',
        description: 'Testing',
        barcode: 'PC-001-001'
      },
      {
        id: '2',
        referenceNumber: 'REF-002',
        code: '1500000000/BUC/PC/0001',
        binCardName: 'BUCKET',
        classification: 'General purpose cleaning kits',
        expenditureName: 'Cleaning and Maintenance of Premises consumables',
        inventoryName: 'Materials and Supplies',
        currentQty: 4.0,
        unit: 'Piece',
        status: 'IN_PROGRESS',
        value: 800,
        unitPrice: 200,
        acquisitionDate: '2025-03-15',
        description: 'Testing',
        barcode: 'PC-001-002'
      },
      {
        id: '3',
        referenceNumber: 'REF-003',
        code: '1500000000/C/PAIR/0001',
        binCardName: 'CHAMOISETTE',
        classification: 'Cleaning cloths or wipes',
        expenditureName: 'Stationery and Printing Consumables',
        inventoryName: 'Materials and Supplies',
        currentQty: 0.0,
        unit: 'Pair',
        status: 'COMPLETED',
        value: 0,
        unitPrice: 150,
        acquisitionDate: '2025-03-15',
        description: 'Testing',
        barcode: 'PC-001-003'
      }
    ];
    
    this.batchItemsSubject.next(sampleItems);
  }

  // Batch Items Management
  getBatchItems(): BatchItem[] {
    return this.batchItemsSubject.getValue();
  }

  addBatchItem(item: BatchItem): void {
    const currentItems = this.getBatchItems();
    const newItem = { ...item, id: this.generateId() };
    this.batchItemsSubject.next([...currentItems, newItem]);
  }

  removeBatchItem(item: BatchItem): void {
    const currentItems = this.getBatchItems();
    const filteredItems = currentItems.filter(i => i.id !== item.id);
    this.batchItemsSubject.next(filteredItems);
  }

  editBatchItem(item: BatchItem): void {
    const currentItems = this.getBatchItems();
    const index = currentItems.findIndex(i => i.id === item.id);
    if (index > -1) {
      currentItems[index] = { ...item };
      this.batchItemsSubject.next([...currentItems]);
    }
    console.log('Editing item:', item);
  }

  createNewBatch(): void {
    this.batchItemsSubject.next([]);
    this.setCurrentView(ViewState.ITEM_SELECTION);
  }

  submitBatch(): boolean {
    const items = this.getBatchItems();
    if (items.length === 0) {
      return false;
    }
    
    const updatedItems = items.map(item => ({
      ...item,
      status: 'IN_PROGRESS' as const,
      modifiedDate: new Date().toISOString()
    }));
    
    this.batchItemsSubject.next(updatedItems);
    return true;
  }

  // Upload Items Management
  getUploadItems(): UploadItem[] {
    const batchItems = this.getBatchItems();
    return batchItems.map((item, index) => ({
      serialNumber: index + 1,
      barcode: item.barcode || `PC-${String(index + 1).padStart(3, '0')}-001`,
      acquisitionDate: item.acquisitionDate || '2025-03-15',
      unitPrice: item.unitPrice || 300,
      description: item.description || 'Testing',
      currentQTY: item.currentQty,
      status: item.status
    }));
  }

  // Document Management
  getDownloadableDocuments(): DownloadableDocument[] {
    return [
      {
        id: '1',
        documentName: 'Stock Take Report.pdf',
        documentType: 'PDF',
        uploadDate: '2025-09-04',
        fileSize: 2048576,
        status: 'Active',
        documentSource: 'UPLOAD',
        required: true
      },
      {
        id: '2',
        documentName: 'Inventory Template.xlsx',
        documentType: 'XLSX',
        uploadDate: '2025-09-03',
        fileSize: 1024000,
        status: 'Active',
        documentSource: 'TEMPLATE',
        required: false
      }
    ];
  }

  // Added missing methods for other components
  getAvailableItems(): AvailableItem[] {
    return [
      {
        id: '1',
        code: '1500000000/TB/PAIR/0001',
        name: 'Toilet brush',
        classification: 'Cleaning supplies',
        unitOfMeasure: 'Pair',
        availableQuantity: 12,
        selected: false
      },
      {
        id: '2',
        code: '1500000000/BUC/PC/0001',
        name: 'Bucket',
        classification: 'Cleaning supplies',
        unitOfMeasure: 'Piece',
        availableQuantity: 4,
        selected: false
      }
    ];
  }

  getSelectedItems(): AvailableItem[] {
    return this.selectedItemsSubject.getValue();
  }

  getDocumentItems(): DocumentItem[] {
    return [
      {
        id: '1',
        name: 'Stock Report.pdf',
        type: 'PDF',
        size: 1024000,
        uploadDate: '2025-09-04',
        status: 'Active'
      }
    ];
  }

  getLegacyStockItems(): LegacyStockItem[] {
    return [
      {
        id: '1',
        batchNumber: 'BATCH-001',
        status: 'CREATED',
        createdDate: '2025-09-04',
        itemCount: 3,
        totalValue: 2000
      },
      {
        id: '2',
        batchNumber: 'BATCH-002',
        status: 'SUBMITTED',
        createdDate: '2025-09-03',
        itemCount: 2,
        totalValue: 1500
      }
    ];
  }

  uploadDocuments(files: FileList): boolean {
    console.log('Uploading documents:', files);
    return files.length > 0;
  }

  downloadDocument(documentId: string): boolean {
    console.log('Downloading document:', documentId);
    return true;
  }

  downloadMultipleDocuments(documentIds: string[]): boolean {
    console.log('Downloading multiple documents:', documentIds);
    return documentIds.length > 0;
  }

  deleteDocument(documentId: string): boolean {
    console.log('Deleting document:', documentId);
    return true;
  }

  previewDocument(documentId: string): void {
    console.log('Previewing document:', documentId);
  }

  // Navigation Methods
  setCurrentView(view: ViewState): void {
    this.currentViewSubject.next(view);
  }

  getCurrentView(): ViewState {
    return this.currentViewSubject.getValue();
  }

  navigateToList(): void {
    this.setCurrentView(ViewState.LIST);
  }

  navigateToDocumentUpload(): void {
    this.setCurrentView(ViewState.DOCUMENT_UPLOAD);
  }

  navigateToDocumentManagement(): void {
    this.setCurrentView(ViewState.DOCUMENT_MANAGEMENT);
  }

  navigateBackToBatchCreation(): void {
    this.setCurrentView(ViewState.BATCH_CREATION);
  }

  // Added missing navigation methods
  navigateToBatchCreation(): void {
    this.setCurrentView(ViewState.BATCH_CREATION);
  }

  navigateToItemSelection(): void {
    this.setCurrentView(ViewState.ITEM_SELECTION);
  }

  // Utility Methods
  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }
}