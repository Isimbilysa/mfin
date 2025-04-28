import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxExtendedPdfViewerModule } from 'ngx-extended-pdf-viewer';
import { DocumentViewerComponent } from 'src/app/shared/components/document-viewer/document-viewer.component';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';
import { AlertModule } from 'src/app/shared/components/alert/alert.module';

/**
 * The Class SharedComponentsDocumentViewerModule.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

@NgModule({
  declarations: [DocumentViewerComponent],
  imports: [
    CommonModule,
    NgxExtendedPdfViewerModule,
    FormsModule,
    ReactiveFormsModule,
    AlertModule
  ],
  exports: [DocumentViewerComponent]
})
export class SharedComponentsDocumentViewerModule { }
