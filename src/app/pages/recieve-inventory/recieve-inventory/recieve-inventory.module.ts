import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RecieveInventoryComponent } from '../recieve-inventory.component';
import { RouterModule } from '@angular/router';
import { IfmisLibsModule } from '@ifmis/ifmis-libs';
import { ReceiptNotesComponent } from '../receipt-notes/receipt-notes.component';

@NgModule({
  declarations: [RecieveInventoryComponent, ReceiptNotesComponent],
  imports: [
    CommonModule,
    RouterModule.forChild([
      { path: 'deliveryNote', component: RecieveInventoryComponent },
      { path: 'receiptNote', component: ReceiptNotesComponent },

    ]),
    IfmisLibsModule,
  ]
})
export class RecieveInventoryModule { }
