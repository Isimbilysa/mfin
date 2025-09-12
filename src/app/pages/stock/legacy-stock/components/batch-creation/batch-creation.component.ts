import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { TableColumn } from '@ifmis/ifmis-libs';
import { LegacyStockService, BatchItem, ViewState } from '../../services/legacy-stock.service';

@Component({
  selector: 'app-batch-creation',
  templateUrl: './batch-creation.component.html',
  styleUrls: ['./batch-creation.component.scss']
})
export class BatchCreationComponent implements OnInit, OnDestroy {
  
  columns: TableColumn[] = [
    { header: 'Reference Number', field: 'referenceNumber' },
    { header: 'Code', field: 'code' },
    { header: 'Bin card Name', field: 'binCardName' },
    { header: 'Classification', field: 'classification' },
    { header: 'Expenditure Name', field: 'expenditureName' },
    { header: 'Inventory Name', field: 'inventoryName' },
    { header: 'Current QTY', field: 'currentQty' },
    { header: 'Unit', field: 'unit' },
    { header: 'Actions', field: 'actions' }
  ];

  actions = [
    { label: 'Manage', icon: 'fas fa-cog', action: 'manage' }
  ];

  batchItems: BatchItem[] = [];
  isLoading = false;
  
  get tableColumns(): TableColumn[] {
    return this.columns;
  }
  
  batchInfo = {
    status: 'CREATED',
    createdDate: '2025-09-04 03:34'
  };

  private destroy$ = new Subject<void>();

  constructor(private legacyStockService: LegacyStockService) {}

  ngOnInit(): void {
    this.loadBatchItems();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadBatchItems(): void {
    this.isLoading = true;
    this.legacyStockService.batchItems$
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (items) => {
          this.batchItems = items || [];
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading batch items:', error);
          this.batchItems = [];
          this.isLoading = false;
        }
      });
  }

  refreshBatchItems(): void {
    this.loadBatchItems();
  }

  exportBatchItems(): void {
    if (this.batchItems.length === 0) {
      alert('No batch items to export.');
      return;
    }
    
    const headers = this.columns.map(col => col.header).join(',');
    const rows = this.batchItems.map(item => 
      this.columns.map(col => item[col.field as keyof BatchItem] || '').join(',')
    );
    const csvContent = [headers, ...rows].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `batch-items-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);
  }

  getBatchSummary(): { total: number; pending: number; inProgress: number; completed: number } {
    const summary = {
      total: this.batchItems.length,
      pending: 0,
      inProgress: 0,
      completed: 0
    };

    this.batchItems.forEach(item => {
      switch (item.status?.toUpperCase()) {
        case 'PENDING':
          summary.pending++;
          break;
        case 'IN_PROGRESS':
        case 'PROCESSING':
          summary.inProgress++;
          break;
        case 'COMPLETED':
        case 'FINISHED':
          summary.completed++;
          break;
      }
    });

    return summary;
  }

  getTotalValue(): number {
    return this.batchItems.reduce((total, item) => {
      const value = typeof item.value === 'number' ? item.value : 0;
      return total + value;
    }, 0);
  }

  goBackToItemSelection(): void {
    this.legacyStockService.setCurrentView(ViewState.ITEM_SELECTION);
  }

  createNewBatch(): void {
    if (confirm('Create a new batch? This will clear current selections.')) {
      this.legacyStockService.createNewBatch();
    }
  }

  navigateToDocumentManagement(): void {
    this.legacyStockService.navigateToDocumentManagement();
  }

  // Fixed event handler
  onActionClick(event: any): void {
    if (event && typeof event === 'object') {
      if (event.action && event.item) {
        this.onActionClicked(event);
      } else if (event.detail && event.detail.action && event.detail.item) {
        this.onActionClicked(event.detail);
      } else {
        console.log('Unknown event format:', event);
      }
    }
  }

  onSubmit(): void {
    if (this.batchItems.length === 0) {
      alert('No items in batch to submit.');
      return;
    }

    if (this.legacyStockService.submitBatch()) {
      alert('Legacy batch submitted successfully!');
      this.legacyStockService.navigateToList();
    } else {
      alert('Failed to submit batch. Please try again.');
    }
  }

  onCancel(): void {
    if (confirm('Are you sure you want to cancel? All unsaved changes will be lost.')) {
      this.legacyStockService.navigateToList();
    }
  }

  onSupportingDocument(): void {
    this.legacyStockService.navigateToDocumentUpload();
  }

  onActionClicked(event: { action: string; item: BatchItem }): void {
    switch (event.action) {
      case 'manage':
        this.legacyStockService.navigateToDocumentManagement();
        break;
      case 'edit':
        this.editBatchItem(event.item);
        break;
      case 'delete':
        this.deleteBatchItem(event.item);
        break;
      default:
        console.log('Unknown action:', event.action);
    }
  }

  private editBatchItem(item: BatchItem): void {
    this.legacyStockService.editBatchItem(item);
  }

  private deleteBatchItem(item: BatchItem): void {
    if (confirm(`Are you sure you want to remove "${item.binCardName}" from this batch?`)) {
      this.legacyStockService.removeBatchItem(item);
    }
  }

  onBack(): void {
    this.legacyStockService.navigateToList();
  }

  onBackToItemSelection(): void {
    this.legacyStockService.setCurrentView(ViewState.ITEM_SELECTION);
  }
}