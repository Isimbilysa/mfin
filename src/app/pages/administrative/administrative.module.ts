import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DepartmentComponent } from './department/department.component';
import { IfmisLibsModule } from '@ifmis/ifmis-libs';



@NgModule({
  declarations: [DepartmentComponent],
  imports: [
    CommonModule,
    RouterModule.forChild([
      { path: 'department', component: DepartmentComponent },
    ]),
    IfmisLibsModule
  ]
})
export class AdministrativeModule { }
