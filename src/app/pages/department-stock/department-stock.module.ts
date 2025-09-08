import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DepartmentStockComponent } from './department-stock.component';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'src/app/ifmis/shared/shared.module';
import { StoresRequisitionCreateComponent } from './stores-requisition-create/stores-requisition-create.component';

@NgModule({
  declarations: [
    DepartmentStockComponent,
    StoresRequisitionCreateComponent 
  ],
  imports: [
    CommonModule,
    RouterModule.forChild([
      { path: 'list', component: DepartmentStockComponent },
      { path: 'stores-requisition-create', component: StoresRequisitionCreateComponent },
    ]),
    SharedModule,
  ]
})
export class DepartmentStockModule { }