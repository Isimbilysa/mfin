import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'src/app/ifmis/shared/shared.module';
import { StockBinCardsComponent } from './stock-bin-cards/stock-bin-cards.component';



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
    SharedModule,
  ]
})
export class ReportsModule { }
