import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { TableColumn } from '@ifmis/ifmis-libs';
import { LegacyStockService, UploadItem } from '../../services/legacy-stock.service';

@Component({
  selector: 'app-document-upload',
  templateUrl: './document-upload.component.html',
  styleUrls: ['./document-upload.component.scss']
})
export class DocumentUploadComponent implements OnInit {
  
  @ViewChild('fileInput', { static: false }) fileInput!: ElementRef<HTMLInputElement>;
  
  columns: TableColumn[] = [
    { header: 'S/N', field: 'serialNumber' },
    { header: 'Barcode / Package Label', field: 'barcode' },
    { header: 'Acquisition Date', field: 'acquisitionDate' },
    { header: 'Price/ Unit Price', field: 'unitPrice' },
    { header: 'Description', field: 'description' },
    { header: 'Current QTY', field: 'currentQTY' }
  ];

  actions = [];
  items: UploadItem[] = [];
  uploadedFiles: File[] = [];

  warehouseInfo = {
    warehouse: 'STORAGE',
    location: 'Amahoro Stadium',
    unitOfMeasure: 'Pair',
    binCard: '12.0',
    binCardCode: '1500000000/TB/PAIR/0001',
    binCardName: 'Toilet brush',
    itemUnit: '2.0',
    totalItemQTY: '0'
  };

  constructor(private legacyStockService: LegacyStockService) {}

  ngOnInit(): void {
    this.items = this.legacyStockService.getUploadItems();
  }

  triggerFileInput(): void {
    this.fileInput?.nativeElement?.click();
  }

  onFileUpload(event: any): void {
    const files = event.target.files;
    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (!this.uploadedFiles.find(f => f.name === file.name && f.size === file.size)) {
          this.uploadedFiles.push(file);
        }
      }
      event.target.value = '';
    }
  }

  removeFile(file: File): void {
    const index = this.uploadedFiles.indexOf(file);
    if (index > -1) {
      this.uploadedFiles.splice(index, 1);
    }
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  onSubmit(): void {
    if (this.uploadedFiles.length === 0) {
      alert('Please upload at least one supporting document.');
      return;
    }

    const fileList = this.createFileList();
    if (this.legacyStockService.uploadDocuments(fileList)) {
      alert('Documents uploaded successfully!');
      this.onBack();
    }
  }

  onCancel(): void {
    if (this.uploadedFiles.length > 0) {
      if (confirm('Are you sure you want to cancel? All uploaded files will be lost.')) {
        this.uploadedFiles = [];
        this.onBack();
      }
    } else {
      this.onBack();
    }
  }

  onBack(): void {
    this.legacyStockService.navigateBackToBatchCreation();
  }

  private createFileList(): FileList {
    const dt = new DataTransfer();
    this.uploadedFiles.forEach(file => dt.items.add(file));
    return dt.files;
  }
}