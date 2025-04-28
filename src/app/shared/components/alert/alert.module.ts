
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertComponent } from './alert.component';

/**
 * The Class AlertModule.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

@NgModule({
  declarations: [AlertComponent],
  imports: [
    CommonModule,
  ],
  exports: [AlertComponent]
})
export class AlertModule { }
