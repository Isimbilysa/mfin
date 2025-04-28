import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { InlineSVGModule } from 'ng-inline-svg-2';
import { UserInnerComponent } from './user-inner/user-inner.component';
import { LayoutScrollTopComponent } from './scroll-top/scroll-top.component';
import { TranslationModule } from '../../../../modules/i18n';
import { NgbTooltipModule } from "@ng-bootstrap/ng-bootstrap";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { SharedModule } from "../../../shared/shared.module";
import { TruncatePipe } from 'src/app/shared/pipe/truncate.pipe';
import { SearchableDropdownModule } from 'src/app/shared/components/searchable-dropdown/searchable-dropdown.module';
import { AlertModule } from 'src/app/shared/components/alert/alert.module';

@NgModule({
  declarations: [
    UserInnerComponent,
    LayoutScrollTopComponent,
    TruncatePipe
  ],
  imports: [
    CommonModule,
    FormsModule,
    InlineSVGModule,
    RouterModule,
    TranslationModule,
    NgbTooltipModule,
    SharedModule,
    SearchableDropdownModule,
    ReactiveFormsModule,
    AlertModule
  ],
  exports: [
    UserInnerComponent,
    LayoutScrollTopComponent,
  ],
})
export class ExtrasModule {
}
