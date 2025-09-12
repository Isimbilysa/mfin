import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TableColumn } from '@ifmis/ifmis-libs';
import { LegacyStockService, LegacyStockItem } from '../../services/legacy-stock.service';

@Component({
  selector: 'app-legacy-stock-list',
  templateUrl: './legacy-stock-list.component.html',
  styleUrls: ['./legacy-stock-list.component.scss']
})
export class LegacyStockListComponent implements OnInit {
  
  columns: TableColumn[] = [
    { header: 'Created at', field: 'createdAt' },
    { header: 'Status', field: 'status' }
  ];

  actions = [
    { label: 'View', icon: 'fa fa-eye', action: 'view' }
  ];

  items: LegacyStockItem[] = [];

  constructor(
    private legacyStockService: LegacyStockService,
    private router: Router  // Add Router injection
  ) {}

  ngOnInit(): void {
    this.items = this.legacyStockService.getLegacyStockItems();
  }

  onCreateBatch(): void {
    this.legacyStockService.navigateToItemSelection();
  }

  onActionClicked(event: { action: string; item: any }): void {
    if (event.action === 'view') {
      this.legacyStockService.navigateToBatchCreation();
    }
  }

  // Add this missing method
  onBack(): void {
    // Navigate back to the stock main page
    this.router.navigate(['/stock']);
  }
}