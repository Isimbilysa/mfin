import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DepartmentStockComponent } from './department-stock.component';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'src/app/ifmis/shared/shared.module';



@NgModule({
  declarations: [DepartmentStockComponent],
  imports: [
    CommonModule,
     RouterModule.forChild([
          { path: 'list', component: DepartmentStockComponent },
        ]),
        SharedModule,
  ]
})
export class DepartmentStockModule { }
