import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { InvoiceListComponent } from './invoice-list/invoice-list.component';
import { IfmisLibsModule } from '@ifmis/ifmis-libs';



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
    IfmisLibsModule
  ]
})
export class InvoicesModule { }
