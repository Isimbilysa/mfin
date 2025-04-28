import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchInputComponent } from './search-input.component';
import { SharedModule } from 'src/app/ifmis/shared/shared.module';
import { FormsModule } from '@angular/forms';
import { FloatingLabelComponent } from 'src/app/shared/input/search/floating-label.component';


@NgModule({
  declarations: [SearchInputComponent],
  imports: [
    CommonModule,
    SharedModule, 
    FormsModule,
    FloatingLabelComponent
  ],
  exports: [SearchInputComponent]
})
export class SearchInputModule { }
