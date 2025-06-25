import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RecieveInventoryComponent } from '../recieve-inventory.component';
import { RouterModule } from '@angular/router';
import { IfmisLibsModule } from '@ifmis/ifmis-libs';
import { ReceiptNotesComponent } from '../receipt-notes/receipt-notes.component';
import { DeliveryInfoComponent } from '../delivery-info/delivery-info.component';
import { DeliveryDocsComponent } from '../delivery-docs/delivery-docs.component';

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
    IfmisLibsModule,
  ]
})
export class RecieveInventoryModule { }
