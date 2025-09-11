import { Component, OnInit, OnDestroy } from '@angular/core';
import { Observable, Subject, takeUntil } from 'rxjs';
import { TableColumn } from '@ifmis/ifmis-libs';
import { LegacyStockService, BatchItem } from '../../services/legacy-stock.service';
// Add the following import or definition for ViewState if it exists elsewhere
import { ViewState } from '../../services/legacy-stock.service';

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

  batchItems$: Observable<BatchItem[]>;
  
  batchInfo = {
    status: 'CREATED',
    createdDate: '2025-09-04 03:34'
  };

  private destroy$ = new Subject<void>();

  constructor(private legacyStockService: LegacyStockService) {
    this.batchItems$ = this.legacyStockService.batchItems$;
  }

  ngOnInit(): void {}

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onSubmit(p): void {
    if (this.legacyStockService.submitBatch()) {
      alert('Legacy batch submitted successfully!');
      this.legacyStockService.navigateToList();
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
    if (event.action === 'manage') {
      this.legacyStockService.navigateToDocumentManagement();
    }
  }

  onBack(): void {
    this.legacyStockService.navigateToList();
  }
  // Add this method to your batch-creation.component.ts
onBackToItemSelection(): void {
  this.legacyStockService.setCurrentView(ViewState.ITEM_SELECTION);
}
}