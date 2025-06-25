import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'src/app/ifmis/shared/shared.module';
import { WarehouseCreateComponent } from './warehouse-create/warehouse-create.component';
import { WarehouseDetailsComponent } from './warehouse-details/warehouse-details.component';
import { WarehouseListComponent } from './warehouse-list/warehouse-list.component';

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
    SharedModule,
  ],
})
export class WarehouseModule {}
