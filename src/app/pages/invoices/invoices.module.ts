import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'src/app/ifmis/shared/shared.module';
import { InvoiceListComponent } from './invoice-list/invoice-list.component';



@NgModule({
  declarations: [InvoiceListComponent],
  imports: [
    CommonModule,
    RouterModule.forChild([
      {
        path: 'list',
        component: InvoiceListComponent,
       
      }
    ]),
    SharedModule
  ]
})
export class InvoicesModule { }
