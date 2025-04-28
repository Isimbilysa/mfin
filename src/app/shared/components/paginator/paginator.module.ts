import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaginatorComponent } from './paginator.component';

/**
 * The Class PaginatorModule.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

@NgModule({
  declarations: [PaginatorComponent],
  imports: [
    CommonModule,
  ],
  exports: [PaginatorComponent]
})

export class PaginatorModule { }
