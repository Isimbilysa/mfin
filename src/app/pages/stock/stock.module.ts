import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { StockComponent } from './stock.component';
import { IfmisLibsModule } from '@ifmis/ifmis-libs';
import { BinCardsComponent } from './bin-cards/bin-cards.component';
import { BinCardCreateComponent } from './bin-cards/bin-card-create/bin-card-create.component';
import { StockRegistrationComponent } from './stock-registration/stock-registration.component';
import { StockRequisitionComponent } from './stock-requisition/stock-requisition.component';
import { StockDetailsComponent } from './stock-details/stock-details.component';
import { LegacyStockComponent } from './legacy-stock/legacy-stock.component';
import { StockRegistrationDetailsComponent } from './stock-registration/stock-registration-details/stock-registration-details.component';
import { StockItemDetailsComponent } from './stock-registration/stock-item-details/stock-item-details.component';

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
  ],
  imports: [
    CommonModule,
    RouterModule.forChild([
      {
        path: 'items',
        component: StockComponent,
      },
      {
        path:'items/details',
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
        path:'legacy-stock',
        component: LegacyStockComponent
      }
    ]),
    IfmisLibsModule,
  ],
})
export class StockModule {}
