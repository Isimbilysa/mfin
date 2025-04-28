import { Component, ChangeDetectionStrategy, Input, TemplateRef, ViewChild, OnInit, ChangeDetectorRef, Output, EventEmitter } from '@angular/core';
import { Modal } from 'bootstrap';
import { NgForm } from '@angular/forms';
import { NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { DocumentSigningRequestDto } from 'src/app/common/dto/document/document-signing-request-dto';
import { ESignatoryLevel } from 'src/app/common/utils/document/esignatory-level';
import { PrincipalDto } from 'src/app/common/dto/principal-dto';
import { AuthService, UserType } from 'src/app/modules/auth';
import { AccessTokenResponseDto } from 'src/app/common/dto/access-token-response-dto';
import { PrincipalCertificateService } from 'src/app/pages/profile/services/principal-certificate.service';
import { PrincipalCertificateDto } from 'src/app/common/dto/principal-certificate-dto';
import { GenericDeserializer } from 'src/app/common/utils/generic-deserializer';
import { DocumentService } from 'src/app/pages/document/document-service/document-service';
import { Router } from '@angular/router';
import { AlertComponent } from '../alert/alert.component';
import { EBusinessDocumentTypeConstants } from 'src/app/common/utils/ebusiness-document-type-constants';
import { ReferenceDocumentDto } from 'src/app/common/dto/reference-document-dto';
import { BusinessDocumentDto } from 'src/app/common/dto/document/business-document-dto';
import { BusinessDocumentRequestDto } from 'src/app/common/dto/document/business-document-request-dto';
import { EBusinessProcess } from 'src/app/common/utils/ebusiness-process';
import { EDocumentSource } from 'src/app/common/utils/edocument-source';
import { BusinessDocumentPreview } from 'src/app/common/utils/document/business-document-preview';


/**
 * The Class DocumentViewerComponent.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

@Component({
  selector: 'app-document-viewer',
  templateUrl: './document-viewer.component.html',
  styleUrls: ['./document-viewer.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DocumentViewerComponent implements OnInit {
  @Input() pdfSrc: string | ArrayBuffer | Blob | Uint8Array | URL | { range: any; } | undefined;
  @Input() pdfByte: Blob | undefined;
  @Input() documentTitle: string | undefined;
  @Input() isDocumentSignable: boolean | undefined = false;
  @Input() isDocumentAwaitingToBeUploaded: boolean | undefined = false;
  @Input() businessDocumentPreview : BusinessDocumentPreview | undefined;
  @Input() objectId: String | undefined;
  @Input() redirectionUrl: String | undefined;
  @Input() signatoryLevel: ESignatoryLevel | undefined;
  @Input() serviceUrl: string;
  @Output() allowedToRefresh = new EventEmitter<boolean>();

  currentUser: PrincipalDto = new PrincipalDto();
  userType: UserType;
  accessTokenDto: AccessTokenResponseDto | undefined;
  private genericDeserializer: GenericDeserializer = new GenericDeserializer();

  @ViewChild('certificateSignModal')
  formModal: TemplateRef<any>;

  @ViewChild('alert') alert!: AlertComponent;

  modalConfig: NgbModalOptions = {
    modalDialogClass: 'modal-dialog modal-dialog-centered mw-650px',
  };

  isFullScreen = false;
  showZoomButtons = false;
  initialHeight = "400px"

  certificatePassword = '';

  documentSigningRequestDto: DocumentSigningRequestDto = new DocumentSigningRequestDto();

  isCertificatePasswordModalOpen = false;
  isNavigationAllowed = false;

  referenceDocument: ReferenceDocumentDto = new ReferenceDocumentDto();
  businessDocument: BusinessDocumentDto = new BusinessDocumentDto();
  businessDocumentRequest: BusinessDocumentRequestDto = new BusinessDocumentRequestDto();
  

  constructor(
    private auth: AuthService,
    private cdr: ChangeDetectorRef,
    private principalCertificateService: PrincipalCertificateService,
    private documentService: DocumentService,
    private router: Router,
  ) { }

  ngOnInit(): void {
    this.userType = this.auth.currentUserValue;
    this.accessTokenDto = this.auth.currentUserAccessTokenValue;
    if (this.userType) {
      this.auth.getPrincipalUserById(this.userType.username.toString())
        .subscribe(resp => {
          if (resp) {
            console.log(resp)
            this.currentUser = resp;
            if (this.accessTokenDto && this.accessTokenDto.accessToken) {
              this.principalCertificateService.getActivePrincipalCertificate(this.currentUser, this.accessTokenDto.accessToken.toString())
                .subscribe(
                  (resp => {
                    console.log(resp)
                    let principalCertificateDto: PrincipalCertificateDto = new PrincipalCertificateDto();
                    principalCertificateDto = this.genericDeserializer.deserializeJson(resp.result, PrincipalCertificateDto);
                    this.currentUser.certificateContent = principalCertificateDto.certificateContent
                    this.cdr.detectChanges();
                  })
                )
            }
            this.cdr.detectChanges();
          }
        })

    }
  }

  toggleFullScreen() {
    this.isFullScreen = !this.isFullScreen;
    const modalElement = document.getElementById('document-modal-dialog');
    if (this.isFullScreen) {
      this.initialHeight = "550px"
      this.showZoomButtons = true;
      modalElement?.classList.add('fullscreen');
    } else {
      this.initialHeight = "400px"
      this.showZoomButtons = false;
      modalElement?.classList.remove('fullscreen');
    }
  }

  removeDocumentViewModal() {
    const modal = document.getElementById('documentModal');
    if (modal) {
      const modalElement = document.getElementById('document-modal-dialog');
      this.isFullScreen = false;
      modalElement?.classList.remove('fullscreen');
      this.initialHeight = "400px"
      this.showZoomButtons = false;

      const modalInstance = new Modal(modal)
      modalInstance.dispose();

      $('body').removeClass('modal-open');
      $('.modal-backdrop').remove();

      if (this.redirectionUrl && this.isNavigationAllowed ){
        this.router.navigate([this.redirectionUrl]);
      }
    }

  }

  removeSpecificModal(htmlElement: string) {
    const modal = document.getElementById(htmlElement);
    if (modal) {
      const modalInstance = modal
      modalInstance.remove();
    }
  }

  openCertificatePasswordModal() {
    this.isCertificatePasswordModalOpen = !this.isCertificatePasswordModalOpen;
    const modalElement = document.getElementById('documentModal');
    if (this.isCertificatePasswordModalOpen)
      modalElement?.classList.add('document-modal');
    else
      modalElement?.classList.remove('document-modal');
    this.showCertificateSignModal();
  }

  showCertificateSignModal() {
    const modal = document.getElementById('certificateSignModal');
    if (modal) {
      const modalInstance = new Modal(modal);
      modalInstance.show();
    }
  }

  disposeCertificateModal() {
    const modal = document.getElementById('certificateSignModal');
    if (modal) {
      this.isCertificatePasswordModalOpen = !this.isCertificatePasswordModalOpen;
      const modalElement = document.getElementById('documentModal');
      modalElement?.classList.remove('document-modal');
      this.cdr.detectChanges();
    }
  }


  saveUploadedDocument(){
    console.log(this.businessDocumentPreview)
    if(this.businessDocumentPreview){
      this.persistDocument(
        this.businessDocumentPreview?.file , 
        this.businessDocumentPreview?.objectId,
        this.businessDocumentPreview?.baseName , 
        this.businessDocumentPreview?.documentType, 
        this.businessDocumentPreview?.documentSource,
        this.businessDocumentPreview?.businessProcess);
    }

    if(this.allowedToRefresh){
      this.isDocumentAwaitingToBeUploaded = false;
      this.cdr.detectChanges();
    }
  }


  removeCertificateModal() {
    const modal = document.getElementById('certificateSignModal');
    if (modal) {
      this.isCertificatePasswordModalOpen = !this.isCertificatePasswordModalOpen;
      const modalElement = document.getElementById('documentModal');
      modalElement?.classList.remove('document-modal');
      const modalInstance = modal
      modalInstance.remove();
      this.cdr.detectChanges();
    }
  }

  onSubmit(event: Event, myForm: NgForm) {
    if (myForm && myForm.invalid) {
      return;
    }
    if (!this.signatoryLevel) {
      this.callNotificationAlert("danger", "Signatory Level is Required , contact Administrator for a help!");
      return;
    }

    // this.sendBlobAsByteArray(this.pdfSrc);
    if (this.pdfByte) {
      const reader = new FileReader();

      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        this.documentSigningRequestDto.pdfBytesEncoded = base64String;
        this.documentSigningRequestDto.objectId = this.objectId;
        this.documentSigningRequestDto.principalDto = this.currentUser;

        if (this.signatoryLevel)
          this.documentSigningRequestDto.signatoryLevel = this.signatoryLevel
        // console.log("Here is document signing request dto: ", this.documentSigningRequestDto)
        this.documentService.signDocument(this.documentSigningRequestDto, this.serviceUrl).subscribe(
          (response: Blob) => {
            this.pdfSrc = URL.createObjectURL(response);
            this.removeDocumentViewModal();
            this.removeCertificateModal();
            this.showSignedDocumentModal();

          },
          (error) => {
            if(error != undefined)
              console.log(error)
            this.callNotificationAlert("danger", this.extractText(error.error));
          }
        )
        this.cdr.detectChanges();
        // console.log(base64String)
      };

      reader.readAsDataURL(this.pdfByte);
    }
  };

  showSignedDocumentModal() {
    const modal = document.getElementById('documentModal');
    if (modal) {
      const modalInstance = new Modal(modal);
      this.isDocumentSignable = false;
      this.isNavigationAllowed = true;
      modalInstance.show();
    }
  }

  callNotificationAlert(alertType: string, alertMessage: string): void {
    setTimeout(() => {
      this.alert.alertType = alertType;
      this.alert.message = alertMessage;
      this.alert.show();
    });
  }


  extractText(obj: any): string {
    var textArray: string[] = [];

    for (var key in obj) {
      if (typeof obj[key] === 'string') {
        textArray.push(obj[key]);
      } else if (typeof obj[key] === 'object') {
        textArray = textArray.concat(this.extractText(obj[key]));
      }
    }
    var uniqueTextArray = Array.from(new Set(textArray));
    var text = uniqueTextArray.join('\n');

    return text;
  }

  private persistDocument(file: File, objectId: String, baseName: string, documentType: EBusinessDocumentTypeConstants, documentSource : EDocumentSource , businessProcess : EBusinessProcess): Promise<{ baseName: string; id: String | undefined }> {
    return new Promise((resolve, reject) => {
      this.referenceDocument = this.createReferenceDocument(objectId, baseName, documentType);
      this.businessDocument = this.getBusinessDocument(
        this.referenceDocument.fileName,
        objectId,
        businessProcess,
        documentSource,
        documentType,
        true
      );
      this.businessDocumentRequest.businessDocumentDto = this.businessDocument;
      this.businessDocumentRequest.referenceDocumentDto = this.referenceDocument;

      const reader = new FileReader();
      reader.onload = () => {
        const base64String = (reader.result as string).split(',')[1];
        this.businessDocumentRequest.fileContentEncoded = base64String;

        this.documentService.createBusinessDocumentRequest(file, this.businessDocumentRequest).subscribe({
          next: (resp) => {
            this.callNotificationAlert("success", resp.message);

            this.businessDocument = this.genericDeserializer.deserializeJson<BusinessDocumentDto>(
              resp.result,
              BusinessDocumentDto
            );
            this.allowedToRefresh.emit(true);
            this.cdr.detectChanges();
            resolve({ baseName, id: this.businessDocument.id });
          },
          error: (err) => {
            this.allowedToRefresh.emit(false);
            this.cdr.detectChanges();
            reject(err);
          }
        });
      };

      reader.onerror = (err) => reject(err);
      reader.readAsDataURL(file);
    });
  }
  
  private createReferenceDocument(objectId: String, baseName: string, bucket: string): ReferenceDocumentDto {
    this.referenceDocument = new ReferenceDocumentDto();
    this.referenceDocument.fileName = baseName;
    this.referenceDocument.baseName = baseName;
    this.referenceDocument.extension = 'pdf';
    this.referenceDocument.objectId = objectId;
    this.referenceDocument.bucket = bucket;
    return this.referenceDocument;
  }

  private getBusinessDocument(fileName: String, objectId: String, businessProcess: EBusinessProcess, source: EDocumentSource, documentType: String, isRequired: Boolean): BusinessDocumentDto {
    this.businessDocument = new BusinessDocumentDto();
    this.businessDocument.documentName = fileName;
    this.businessDocument.businessObjectId = objectId;
    this.businessDocument.businessProcess = businessProcess;
    this.businessDocument.documentSource = source;
    this.businessDocument.documentTypeName = documentType;
    this.businessDocument.required = isRequired;
    return this.businessDocument;
  }

}

