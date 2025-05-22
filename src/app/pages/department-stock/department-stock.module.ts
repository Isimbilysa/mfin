import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DepartmentStockComponent } from './department-stock.component';
import { RouterModule } from '@angular/router';
import { IfmisLibsModule } from '@ifmis/ifmis-libs';



@NgModule({
  declarations: [DepartmentStockComponent],
  imports: [
    CommonModule,
     RouterModule.forChild([
          { path: 'list', component: DepartmentStockComponent },
        ]),
        IfmisLibsModule,
  ]
})
export class DepartmentStockModule { }
