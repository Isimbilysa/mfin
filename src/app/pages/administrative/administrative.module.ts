import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DepartmentComponent } from './department/department.component';
import { IfmisLibsModule } from '@ifmis/ifmis-libs';
import { DepartmentCreateComponent } from './department/department-create/department-create.component';
import { EmployeeComponent } from './employee/employee.component';
import { ItemUnitsComponent } from './item-units/item-units.component';
import { ItemsUnitsCreateComponent } from './item-units/items-units-create/items-units-create.component';
import { CostCenterComponent } from './cost-center/cost-center.component';
import { DepartmentDetailsComponent } from './department/department-details/department-details.component';
import { AssignItemsComponent } from './cost-center/assign-items/assign-items.component';

@NgModule({
  declarations: [
    DepartmentComponent,
    DepartmentCreateComponent,
    EmployeeComponent,
    ItemUnitsComponent,
    ItemsUnitsCreateComponent,
    CostCenterComponent,
    DepartmentDetailsComponent,
    AssignItemsComponent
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
      { path: 'cost-center', component: CostCenterComponent },
      { path: 'cost-center/assign-items', component: AssignItemsComponent },

    ]),
    IfmisLibsModule,
  ],
})
export class AdministrativeModule {}
