import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InlineSVGModule } from 'ng-inline-svg-2';
import { ProfileRoutingModule } from './profile-routing.module';
import { ProfileComponent } from './profile.component';
import { SharedModule } from "../../ifmis/shared/shared.module";
import { AlertModule } from 'src/app/shared/components/alert/alert.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    ProfileComponent,
  ],
  imports: [
   CommonModule,
    ProfileRoutingModule,
    InlineSVGModule,
    SharedModule,
    AlertModule,
    FormsModule,
    ReactiveFormsModule,
  ],
})
export class ProfileModule { }
