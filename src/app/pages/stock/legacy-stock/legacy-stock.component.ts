import { Component, OnInit, OnDestroy } from '@angular/core';
import { Observable, Subject, takeUntil } from 'rxjs';
import { LegacyStockService, ViewState } from './services/legacy-stock.service';

@Component({
  selector: 'app-legacy-stock',
  templateUrl: './legacy-stock.component.html',
  styleUrls: ['./legacy-stock.component.scss']
})
export class LegacyStockComponent implements OnInit, OnDestroy {
  
  currentView$: Observable<ViewState>;
  ViewState = ViewState; // Expose enum to template
  
  private destroy$ = new Subject<void>();

  // Breadcrumb configuration
  breadcrumbItems = [
    { label: 'Dashboard', url: '/' },
    { label: 'Stock Bin Cards Management', url: '/stock' },
    { label: 'Legacy Stock', url: '/stock/legacy-stock' }
  ];

  documentManagementBreadcrumb = [
    { label: 'Dashboard', url: '/' },
    { label: 'Bin Card Management', url: '/stock' },
    { label: 'Bin Card List', url: '/stock/legacy-stock' },
    { label: 'Stock Legacy Batch Documents', url: '' }
  ];

  constructor(private legacyStockService: LegacyStockService) {
    this.currentView$ = this.legacyStockService.currentView$;
  }

  ngOnInit(): void {
    // Initialize with list view
    this.legacyStockService.setCurrentView(ViewState.LIST);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  getCurrentBreadcrumb(): any[] {
    const currentView = this.legacyStockService.getCurrentView();
    return currentView === ViewState.DOCUMENT_MANAGEMENT 
      ? this.documentManagementBreadcrumb 
      : this.breadcrumbItems;
  }
}