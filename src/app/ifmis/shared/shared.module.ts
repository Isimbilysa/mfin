import {NgModule} from '@angular/core';
import {KeeniconComponent} from './keenicon/keenicon.component';
import {CommonModule} from "@angular/common";
import { IfmisLibsModule } from '@ifmis/ifmis-libs';
import { Alert } from 'bootstrap';
import { AlertModule } from 'src/app/shared/components/alert/alert.module';

@NgModule({
  declarations: [
    KeeniconComponent
  ],
  imports: [
    CommonModule,IfmisLibsModule
  ],
  exports: [
    KeeniconComponent,IfmisLibsModule,AlertModule
  ]
})
export class SharedModule {
}
