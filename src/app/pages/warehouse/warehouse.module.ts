import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { WarehouseListComponent } from './warehouse-list/warehouse-list.component';
import { IfmisLibsModule } from '@ifmis/ifmis-libs';
import { WarehouseCreateComponent } from './warehouse-create/warehouse-create.component';

@NgModule({
  declarations: [WarehouseListComponent, WarehouseCreateComponent],
  imports: [
    CommonModule,
    RouterModule.forChild([
      {
        path: 'list',
        component: WarehouseListComponent,
      },
      {
        path: 'create',
        component: WarehouseCreateComponent,
      },
    ]),
    IfmisLibsModule,
  ],
})
export class WarehouseModule {}
