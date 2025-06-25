import {NgModule} from '@angular/core';
import {KeeniconComponent} from './keenicon/keenicon.component';
import {CommonModule} from "@angular/common";
import { IfmisLibsModule } from '@ifmis/ifmis-libs';

@NgModule({
  declarations: [
    KeeniconComponent
  ],
  imports: [
    CommonModule,IfmisLibsModule
  ],
  exports: [
    KeeniconComponent,IfmisLibsModule
  ]
})
export class SharedModule {
}
