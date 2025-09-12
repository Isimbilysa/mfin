import { Component, OnInit, OnDestroy } from '@angular/core';
import { Observable, Subject, takeUntil } from 'rxjs';
import { TableColumn } from '@ifmis/ifmis-libs';
import { LegacyStockService, AvailableItem } from '../../services/legacy-stock.service';

@Component({
  selector: 'app-item-selection',
  templateUrl: './item-selection.component.html',
  styleUrls: ['./item-selection.component.scss']
})
export class ItemSelectionComponent implements OnInit, OnDestroy {
  
  columns: TableColumn[] = [
    { header: 'S/N', field: 'serialNumber' },
    { header: 'Code', field: 'code' },
    { header: 'Bin card Name', field: 'binCardName' },
    { header: 'Classification', field: 'classification' },
    { header: 'Expenditure Name', field: 'expenditureName' },
    { header: 'Inventory Name', field: 'inventoryName' },
    { header: 'QTY', field: 'quantity' },
    { header: 'Unit', field: 'unit' }
  ];

  actions = [];
  items: AvailableItem[] = [];
  selectedItems$: Observable<AvailableItem[]>;
  
  private destroy$ = new Subject<void>();

  constructor(private legacyStockService: LegacyStockService) {
    this.selectedItems$ = this.legacyStockService.selectedItems$;
  }

  ngOnInit(): void {
    this.items = this.legacyStockService.getAvailableItems();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onCreateBatch(): void {
    const selectedItems = this.legacyStockService.getSelectedItems();
    if (selectedItems.length > 0) {
      this.legacyStockService.navigateToBatchCreation();
    } else {
      alert('Please select at least one item to create a batch.');
    }
  }

  onActionClicked(event: { action: string; item: any }): void {
    
  }

  onBack(): void {
    this.legacyStockService.navigateToList();
  }
}