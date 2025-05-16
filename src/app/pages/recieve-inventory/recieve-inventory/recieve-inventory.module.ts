import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RecieveInventoryComponent } from '../recieve-inventory.component';
import { RouterModule } from '@angular/router';
import { IfmisLibsModule } from '@ifmis/ifmis-angular-libs/projects/ifmis-libs/src/lib/ifmis-libs.module';



@NgModule({
  declarations: [RecieveInventoryComponent],
  imports: [
    CommonModule,
     RouterModule.forChild([
        { path: 'deliveryNote',
            component: RecieveInventoryComponent },
  ]),
    IfmisLibsModule,

  
]
})
export class RecieveInventoryModule { }
