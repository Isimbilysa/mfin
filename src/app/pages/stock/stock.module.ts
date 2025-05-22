import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { StockComponent } from './stock.component';
import { IfmisLibsModule } from '@ifmis/ifmis-libs';
import { BinCardsComponent } from './bin-cards/bin-cards.component';
import { BinCardCreateComponent } from './bin-cards/bin-card-create/bin-card-create.component';



@NgModule({
  declarations: [StockComponent, BinCardsComponent, BinCardCreateComponent],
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
  ]),
      IfmisLibsModule

  ],
})
export class StockModule { }
