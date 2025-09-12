import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'src/app/ifmis/shared/shared.module';
import { BinCardCreateComponent } from './bin-cards/bin-card-create/bin-card-create.component';
import { BinCardsComponent } from './bin-cards/bin-cards.component';
import { LegacyStockComponent } from './legacy-stock/legacy-stock.component';
import { StockDetailsComponent } from './legacy-stock/stock-details/stock-details.component';
import { StockItemDetailsComponent } from './stock-registration/stock-item-details/stock-item-details.component';
import { StockRegistrationDetailsComponent } from './stock-registration/stock-registration-details/stock-registration-details.component';
import { StockRegistrationComponent } from './stock-registration/stock-registration.component';
import { StockRequisitionComponent } from './stock-requisition/stock-requisition.component';
import { StockComponent } from './stock.component';

// Legacy Stock Child Components
import { DocumentManagementComponent } from './legacy-stock/components/document-management/document-management.component';
import { DocumentUploadComponent } from './legacy-stock/components/document-upload/document-upload.component';
import { BatchCreationComponent } from './legacy-stock/components/batch-creation/batch-creation.component';
import { ItemSelectionComponent } from './legacy-stock/components/item-selection/item-selection.component';
import { LegacyStockListComponent } from './legacy-stock/components/legacy-stock-list/legacy-stock-list.component';

@NgModule({
  declarations: [
    StockComponent,
    BinCardsComponent,
    BinCardCreateComponent,
    StockRegistrationComponent,
    StockRequisitionComponent,
    StockDetailsComponent,
    LegacyStockComponent,
    StockRegistrationDetailsComponent,
    StockItemDetailsComponent,
    
    // Legacy Stock Child Components
    LegacyStockListComponent,      // Added this missing component
    ItemSelectionComponent,
    BatchCreationComponent, 
    DocumentUploadComponent,
    DocumentManagementComponent   
  ],
  imports: [
    CommonModule,
    RouterModule.forChild([
      {
        path: 'items',
        component: StockComponent,
      },
      {
        path: 'items/details',
        component: StockDetailsComponent
      },
      {
        path: 'bin-cards',
        component: BinCardsComponent,
      },
      {
        path: 'bin-cards/create',
        component: BinCardCreateComponent,
      },
      {
        path: 'stock-registration',
        component: StockRegistrationComponent,
      },
      {
        path: 'stock-registration/details',
        component: StockRegistrationDetailsComponent,
      },
      {
        path: 'stock-registration/details/item-details',
        component: StockItemDetailsComponent
      },
      {
        path: 'stock-requisition',
        component: StockRequisitionComponent,
      },
      {
        path: 'legacy-stock',
        component: LegacyStockComponent
      },
    ]),
    SharedModule,
  ],
})
export class StockModule { }