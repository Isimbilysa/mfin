import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DashboardComponent } from './dashboard.component';
import { ModalsModule } from 'src/app/ifmis/layout/core/modals/modals.module';
import { NgChartsModule } from 'ng2-charts';
import { SpinnerModule } from 'src/app/shared/components/spinner/spinner.module';
import { AlertModule } from 'src/app/shared/components/alert/alert.module';
import { ExpropriationRwandaMapModule } from './expropriation-rwanda-map-data/expropriation-rwanda-map-data.module';
@NgModule({
  declarations: [DashboardComponent],
  imports: [
    CommonModule,
    RouterModule.forChild([
      {
        path: '',
        component: DashboardComponent,
      },
    ]),
    ModalsModule,
    NgChartsModule,
    SpinnerModule,
    AlertModule,
    ExpropriationRwandaMapModule
  ],
})
export class DashboardModule {
  constructor(){
  }
}
