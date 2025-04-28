import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';
import { SearchableDropdownComponent } from './searchable-dropdown.component';

/**
 * The Class SearchableDropdownModule.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */
@NgModule({
  declarations: [SearchableDropdownComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  exports: [SearchableDropdownComponent]
})
export class SearchableDropdownModule { }
