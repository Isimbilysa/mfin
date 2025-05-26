import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { StockComponent } from './stock.component';
import { IfmisLibsModule } from '@ifmis/ifmis-libs';
import { BinCardsComponent } from './bin-cards/bin-cards.component';
import { BinCardCreateComponent } from './bin-cards/bin-card-create/bin-card-create.component';
import { StockRegistrationComponent } from './stock-registration/stock-registration.component';



@NgModule({
  declarations: [StockComponent, BinCardsComponent, BinCardCreateComponent, StockRegistrationComponent],
  imports: [
    CommonModule,
    RouterModule.forChild([
      {
        path: 'items',
        component: StockComponent,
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
  ]),
      IfmisLibsModule

  ],
})
export class StockModule { }
