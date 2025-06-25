import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { WarehouseListComponent } from './warehouse-list/warehouse-list.component';
import { IfmisLibsModule } from '@ifmis/ifmis-libs';
import { WarehouseCreateComponent } from './warehouse-create/warehouse-create.component';
import { WarehouseDetailsComponent } from './warehouse-details/warehouse-details.component';

@NgModule({
  declarations: [WarehouseListComponent, WarehouseCreateComponent, WarehouseDetailsComponent],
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
        {
          path: 'details',
          component: WarehouseDetailsComponent,
        },
    ]),
    IfmisLibsModule,
  ],
})
export class WarehouseModule {}
