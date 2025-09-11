import { Component, OnInit } from '@angular/core';
import { TableColumn } from '@ifmis/ifmis-libs';
import { LegacyStockService, DocumentItem, ViewState } from '../../services/legacy-stock.service';

@Component({
  selector: 'app-document-management',
  templateUrl: './document-management.component.html',
  styleUrls: ['./document-management.component.scss']
})
export class DocumentManagementComponent implements OnInit {
  
  columns: TableColumn[] = [
    { header: 'S/N', field: 'serialNumber' },
    { header: 'Document Type', field: 'documentType' },
    { header: 'Document Source', field: 'documentSource' },
    { header: 'Required', field: 'required' },
    { header: 'Document Name', field: 'documentName' },
    { header: 'Action', field: 'action' }
  ];

  actions = [
    { label: 'Manage', icon: 'fas fa-cog', action: 'manage', buttonClass: 'btn-primary' }
  ];

  items: DocumentItem[] = [];

  constructor(private legacyStockService: LegacyStockService) {}

  ngOnInit(): void {
    this.items = this.legacyStockService.getDocumentItems();
  }

  onActionClicked(event: { action: string; item: DocumentItem }): void {
    if (event.action === 'manage') {
      console.log('Managing document:', event.item);
      alert('Document management feature coming soon!');
    }
  }

  onBack(): void {
    this.legacyStockService.setCurrentView(ViewState.BATCH_CREATION);
  }
}