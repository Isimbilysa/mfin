import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { StockBinCardsComponent } from './stock-bin-cards/stock-bin-cards.component';
import { IfmisLibsModule } from '@ifmis/ifmis-libs';



@NgModule({
  declarations: [StockBinCardsComponent],
  imports: [
    CommonModule,
    RouterModule.forChild([
      {
        path: 'stock-bin-cards',
        component: StockBinCardsComponent,
      }
    ]),
    IfmisLibsModule
  ]
})
export class ReportsModule { }
