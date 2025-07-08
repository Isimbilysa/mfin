import { CommonModule } from "@angular/common";
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IfmisLibsModule } from '@ifmis/ifmis-libs';
import { AlertModule } from 'src/app/shared/components/alert/alert.module';
import { KeeniconComponent } from './keenicon/keenicon.component';

@NgModule({
  declarations: [
    KeeniconComponent
  ],
  imports: [
    CommonModule,IfmisLibsModule,FormsModule,ReactiveFormsModule
  ],
  exports: [
    KeeniconComponent,IfmisLibsModule,AlertModule,FormsModule,ReactiveFormsModule
  ]
})
export class SharedModule {
}
