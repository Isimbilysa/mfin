import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component, HostListener, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { FileService } from '@ifmis/ifmis-libs';
import { NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { Modal } from 'bootstrap';
import { Observable, take } from 'rxjs';
import { AccessTokenResponseDto } from 'src/app/common/dto/access-token-response-dto';
import { PrincipalCertificateDto } from 'src/app/common/dto/principal-certificate-dto';
import { PrincipalDto } from 'src/app/common/dto/principal-dto';
import { DateFormatterUtil } from 'src/app/common/utils/date-formatter-util';
import { EEntityLifeCycle } from 'src/app/common/utils/eentity-life-cycle';
import { GenericDeserializer } from 'src/app/common/utils/generic-deserializer';
import { PrincipalRoleView } from 'src/app/common/view/principal-role-view';
import { AuthService, UserType } from 'src/app/modules/auth';
import { AlertComponent } from 'src/app/shared/components/alert/alert.component';
import { PrincipalCertificateService } from './services/principal-certificate.service';
import { SignDigitalCertificateDto } from 'src/app/common/dto/document/sign-digital-certificate-dto';
import { ProfileService } from './services/profile.service';
import { IMAGE_URL_PREFIX } from 'src/app/common/utils/constants';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent implements OnInit {

  user$: Observable<UserType>;
  showDropdown: boolean[] = [];

  private genericDeserializer: GenericDeserializer = new GenericDeserializer();

  certificates: PrincipalCertificateDto[] = [];
  principalRoles: PrincipalRoleView[] = [];
  currentUser: PrincipalDto = new PrincipalDto();
  userType: UserType;
  accessTokenDto: AccessTokenResponseDto | undefined;
  userSignatureImage: string = './assets/media/avatars/signature_blank.png';

  imageSrc: string = './assets/media/avatars/blank.png';
  responseMsg: string = '';

  isLoading: boolean = false;
  loadSignature: boolean = false;
  selectedFile: File | null = null;
  certificatePassword = '';
  isCertificatePasswordModalOpen = false;

  signDigitalCertificateDto: SignDigitalCertificateDto = new SignDigitalCertificateDto();
  principalCertificateDto: PrincipalCertificateDto = new PrincipalCertificateDto();

  @ViewChild('certificateSignModal')
  formModal: TemplateRef<any>;

  @ViewChild('alert') alert!: AlertComponent;

  modalConfig: NgbModalOptions = {
    modalDialogClass: 'modal-dialog modal-dialog-centered mw-650px',
  };

  constructor(
    private auth: AuthService,
    private cdr: ChangeDetectorRef,
    private principalCertificateService: PrincipalCertificateService,
    private dateFormatter: DateFormatterUtil,
    private profileService: ProfileService, private fileService: FileService
  ) { }

  ngOnInit(): void {
    this.user$ = this.auth.currentUserSubject.asObservable();
    this.userType = this.auth.currentUserValue;
    this.accessTokenDto = this.auth.currentUserAccessTokenValue;
    if (this.userType) {
      this.auth.getPrincipalUserById(this.userType.username.toString())
        .subscribe(resp => {
          if (resp) {
            console.log(resp)
            this.loadSignatureImage(resp.signatureImageContent);
            this.loadUserImage(resp.userImage);
            this.currentUser = resp;
            if (this.accessTokenDto && this.accessTokenDto.accessToken) {
              this.loadUserCertificates();
            }
          }
        })

    }

  }

  loadUserCertificates(): void {
    if (this.accessTokenDto && this.accessTokenDto.accessToken) {
      this.principalCertificateService.getPrincipalCertificates(this.currentUser, this.accessTokenDto.accessToken.toString())
        .pipe(take(1))
        .subscribe({
          next: (response) => {
            this.certificates = this.genericDeserializer.deserializeJsonArray(response.result, PrincipalCertificateDto);
          },
          complete: () => {
            this.cdr.detectChanges();
          },
          error: (error: HttpErrorResponse) => {
            this.callNotificationAlert("danger", error.error.message);
            this.cdr.detectChanges();
          }
        });
    }
  }

  initDropdownArray() {
    this.showDropdown = new Array(1).fill(false);
  }

  loadSignatureImage(signatureImageContent: String): void {
    if (signatureImageContent) {
      this.userSignatureImage = `data:image/png;base64,${signatureImageContent}`;
    }

  }

  loadUserImage(userImage: String): void {
    if (userImage) {
      this.imageSrc = IMAGE_URL_PREFIX + userImage;
    }
  }

  toggleDropdown(index: number) {
    this.showDropdown.fill(false);
    this.showDropdown[index] = !this.showDropdown[index];
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const targetElement = event.target as HTMLElement;
    const isDropdownButton = targetElement.closest('.dropdown-toggle');

    // If the click was not on the dropdown button, close all dropdowns
    if (!isDropdownButton) {
      this.closeAllDropdowns();
    }
  }

  closeAllDropdowns() {
    this.showDropdown.fill(false);
  }

  localDateFormatter(date: Date | null | undefined): String | null | undefined {
    return this.dateFormatter.formatToUi(date);
  }

  isUploadCertificateAllowed(): boolean | undefined {
    const matchingCertificate = this.certificates.find(data => data.entityState === EEntityLifeCycle.ACTIVE);
    if (matchingCertificate)
      return false;
    return true;
  }

  activateCertificate(certificate: PrincipalCertificateDto): void {
    certificate.entityState = EEntityLifeCycle.ACTIVE;
    if (this.accessTokenDto && this.accessTokenDto.accessToken) {
      this.principalCertificateService.updatePrincipalCertificateState(certificate, this.accessTokenDto.accessToken).pipe(take(1)).subscribe({
        next: (response) => {
          this.responseMsg = response.message;
        },
        complete: () => {
          this.callNotificationAlert("success", this.responseMsg);
          this.loadUserCertificates();
          this.cdr.detectChanges();
        },
        error: (error: HttpErrorResponse) => {
          this.callNotificationAlert("danger", error.error.message);
          this.cdr.detectChanges();
        }
      });
    }
  }

  deactivateCertificate(certificate: PrincipalCertificateDto): void {
    certificate.entityState = EEntityLifeCycle.INACTIVE;
    if (this.accessTokenDto && this.accessTokenDto.accessToken) {
      this.principalCertificateService.updatePrincipalCertificateState(certificate, this.accessTokenDto.accessToken).pipe(take(1)).subscribe({
        next: (response) => {
          this.responseMsg = response.message;
        },
        complete: () => {
          this.callNotificationAlert("success", this.responseMsg);
          this.loadUserCertificates();
          this.cdr.detectChanges();
        },
        error: (error: HttpErrorResponse) => {
          this.callNotificationAlert("danger", error.error.message);
          this.cdr.detectChanges();
        }
      });
    }
  }

  callNotificationAlert(alertType: string, alertMessage: string): void {
    setTimeout(() => {
      this.alert.alertType = alertType;
      this.alert.message = alertMessage;
      this.alert.show();
    });
  }

  onImageUploaded(imageData: string): void {
    this.imageSrc = IMAGE_URL_PREFIX + imageData;
    this.isLoading = true;
    this.cdr.detectChanges();
    this.currentUser = { ...this.currentUser, userImage: imageData };
    this.profileService.updateUserProfileImage(this.currentUser).pipe(take(1)).subscribe({
      next: (response) => {
        this.responseMsg = response.message;
      },
      complete: () => {
        this.isLoading = false;
        window.location.reload();
        this.cdr.detectChanges();


      },
      error: (error: HttpErrorResponse) => {
        this.isLoading = false;
        this.callNotificationAlert("danger", error.error.message);
        this.cdr.detectChanges();
      }
    });
  }

  onSignatureImageUploaded(imageData: string): void {
    this.userSignatureImage = IMAGE_URL_PREFIX + imageData;
    this.loadSignature = true;
    this.cdr.detectChanges();
    this.currentUser = { ...this.currentUser, signatureImageContent: imageData };
    this.profileService.uploadUserSignatureImage(this.currentUser).pipe(take(1)).subscribe({
      next: (response) => {
        this.responseMsg = response.message;
      },
      complete: () => {
        this.loadSignature = false;
        this.callNotificationAlert("success", this.responseMsg);
        this.cdr.detectChanges();
      },
      error: (error: HttpErrorResponse) => {
        this.loadSignature = false;
        this.callNotificationAlert("danger", error.error.message);
        this.cdr.detectChanges();
      }
    });
  }

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.selectedFile = file;
      if (this.validateFile(file)) {
        const blob = await this.fileService.fileToBase64(this.selectedFile);
        this.signDigitalCertificateDto.certBytes = blob;
        this.openCertificatePasswordModal();
      } else {
        this.callNotificationAlert("danger", "Invalid file format. Please upload a .pfx file.");
      }

    }
  }
  validateFile(file: File): boolean {
    // Validate file is  application/x-pkcs12
    if (!file.type.startsWith('application/x-pkcs12')) {
      return false;
    }
    return true;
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
      const modalInstance = modal
      modalInstance.remove();
      window.location.reload();
    }
  }
  removeCertificateModal() {
    const modal = document.getElementById('certificateSignModal');
    if (modal) {
      this.isCertificatePasswordModalOpen = !this.isCertificatePasswordModalOpen;
      const modalInstance = modal
      modalInstance.remove();
      this.cdr.detectChanges();
    }
  }
  onSubmit(event: Event, myForm: NgForm) {
    if (myForm && myForm.invalid) {
      return;
    }
    this.isLoading = true;
    this.profileService.onSignDigitalCertificate(this.signDigitalCertificateDto).subscribe({
      next: (response) => {
        this.signDigitalCertificateDto = response.result;
      },
      complete: () => {
        this.isLoading = false;
        this.cdr.detectChanges();
        if (this.checkCertificateExists()) {
          myForm.resetForm();
          this.callNotificationAlert("danger", "Certificate already exists. Remove existing certificate before you proceed.");
          return;
        }
        this.saveDigitalCertificate();

      },
      error: (error: HttpErrorResponse) => {
        this.isLoading = false;
        console.log('http error', error);
        this.callNotificationAlert("danger", error.error.message);
        this.cdr.detectChanges();
      }
    });

  }

  checkCertificateExists(): boolean {
    return this.certificates.some(cert => cert.certificateContent === this.signDigitalCertificateDto.certBytes);

  }


  saveDigitalCertificate(): void {
    this.principalCertificateDto.certificateContent = this.signDigitalCertificateDto.certBytes;
    this.principalCertificateDto.certificateName = this.selectedFile!.name;
    this.principalCertificateDto.principal = this.currentUser;
    this.principalCertificateDto.entityState = EEntityLifeCycle.ACTIVE;
    this.principalCertificateDto.certificateExpiredDate = this.signDigitalCertificateDto.certificateExpiredDate;
    this.profileService.saveUserCertificate(this.principalCertificateDto).subscribe({
      next: (response) => {
        this.responseMsg = response.message;
      },
      complete: () => {
        window.location.reload();
        this.disposeCertificateModal();
        this.callNotificationAlert("success", this.responseMsg);
        this.cdr.detectChanges();
      },
      error: (error: HttpErrorResponse) => {
        this.callNotificationAlert("danger", error.error.message);
        this.cdr.detectChanges();
      }
    });
  }

  removeCertificate(certificate: PrincipalCertificateDto): void {
    this.profileService.deleteUserCertificate(certificate).pipe(take(1)).subscribe({
      next: (response) => {
        this.responseMsg = response.message;
      },
      complete: () => {
        this.callNotificationAlert("success", this.responseMsg);
        this.loadUserCertificates();
      },
      error: (error: HttpErrorResponse) => {
        this.callNotificationAlert("danger", error.error.message);
        this.cdr.detectChanges();
      }
    });
  }


}
