import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'src/app/ifmis/shared/shared.module';
import { AssignItemsComponent } from './cost-center/assign-items/assign-items.component';
import { CostCenterComponent } from './cost-center/cost-center.component';
import { DepartmentCreateComponent } from './department/department-create/department-create.component';
import { DepartmentDetailsComponent } from './department/department-details/department-details.component';
import { DepartmentComponent } from './department/department.component';
import { EmployeeComponent } from './employee/employee.component';
import { ItemUnitsComponent } from './item-units/item-units.component';
import { ItemsUnitsCreateComponent } from './item-units/items-units-create/items-units-create.component';
@NgModule({
  declarations: [
    DepartmentComponent,
    DepartmentCreateComponent,
    EmployeeComponent,
    ItemUnitsComponent,
    ItemsUnitsCreateComponent,
    CostCenterComponent,
    DepartmentDetailsComponent,
    AssignItemsComponent,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild([
      { path: 'department', component: DepartmentComponent },
      { path: 'department/create', component: DepartmentCreateComponent },
      { path: 'department/details', component: DepartmentDetailsComponent },
      { path: 'employee', component: EmployeeComponent },
      { path: 'item-units', component: ItemUnitsComponent },
      { path: 'item-units/create', component: ItemsUnitsCreateComponent },
      { path: 'cost-centers', component: CostCenterComponent },
      { path: 'cost-centers/assign-items-units', component: AssignItemsComponent },

    ]),
    SharedModule,
  ],
})
export class AdministrativeModule {}
