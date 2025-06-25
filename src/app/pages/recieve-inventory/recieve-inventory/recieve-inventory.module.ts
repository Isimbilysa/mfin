import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'src/app/ifmis/shared/shared.module';
import { DeliveryDocsComponent } from '../delivery-docs/delivery-docs.component';
import { DeliveryInfoComponent } from '../delivery-info/delivery-info.component';
import { ReceiptNotesComponent } from '../receipt-notes/receipt-notes.component';
import { RecieveInventoryComponent } from '../recieve-inventory.component';

@NgModule({
  declarations: [RecieveInventoryComponent, ReceiptNotesComponent, DeliveryInfoComponent, DeliveryDocsComponent],
  imports: [
    CommonModule,
    RouterModule.forChild([
      { path: 'deliveryNote', component: RecieveInventoryComponent },
      { path: 'receiptNote', component: ReceiptNotesComponent },
      {path:'deliveryNote/delivery-info', component: DeliveryInfoComponent},
      {path:'deliveryNote/delivery-docs', component: DeliveryDocsComponent},
    ]),
    SharedModule,
  ]
})
export class RecieveInventoryModule { }
