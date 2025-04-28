import { ChangeDetectorRef, Component, HostListener, OnInit, ViewChild } from '@angular/core';
import { Observable } from 'rxjs'; import { PrincipalCertificateDto } from 'src/app/common/dto/principal-certificate-dto';
import { PrincipalDto } from 'src/app/common/dto/principal-dto';
import { PrincipalRoleView } from 'src/app/common/view/principal-role-view';
import { GenericDeserializer } from 'src/app/common/utils/generic-deserializer';
import { UserType, AuthService } from 'src/app/modules/auth';
import { PrincipalCertificateService } from './services/principal-certificate.service';
import { AccessTokenResponseDto } from 'src/app/common/dto/access-token-response-dto';
import { DateFormatterUtil } from 'src/app/common/utils/date-formatter-util';
import { EEntityLifeCycle } from 'src/app/common/utils/eentity-life-cycle';
import { AlertComponent } from 'src/app/shared/components/alert/alert.component';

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
  userSignatureImage: string | undefined;

  @ViewChild('alert') alert!: AlertComponent;

  constructor(
    private auth: AuthService,
    private cdr: ChangeDetectorRef,
    private principalCertificateService: PrincipalCertificateService,
    private dateFormatter: DateFormatterUtil,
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
            this.currentUser = resp;
            if (this.accessTokenDto && this.accessTokenDto.accessToken) {
              this.principalCertificateService.getPrincipalCertificates(this.currentUser, this.accessTokenDto.accessToken.toString())
                .subscribe(
                  (resp => {
                    console.log(resp)
                    this.certificates = this.genericDeserializer.deserializeJsonArray(resp.result, PrincipalCertificateDto);
                    this.cdr.detectChanges();
                  })
                )
            }
          }
        })

    }

  }

  initDropdownArray() {
    this.showDropdown = new Array(1).fill(false);
  }

  loadSignatureImage(signatureImageContent: String): void {
    if (signatureImageContent)
      this.userSignatureImage = `data:image/png;base64,${signatureImageContent}`;
    else
      this.userSignatureImage = "./assets/media/avatars/signature_blank.png";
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

  isUploadCertificateAllowed() : boolean | undefined {
    const matchingCertificate = this.certificates.find(data => data.entityState === EEntityLifeCycle.ACTIVE);
    if(matchingCertificate)
      return false;
    return true;
  }
  
  activateCertificate(certificate: PrincipalCertificateDto): void {
    certificate.entityState = EEntityLifeCycle.ACTIVE;
    if (this.accessTokenDto && this.accessTokenDto.accessToken) {
      this.principalCertificateService.updatePrincipalCertificateState(certificate, this.accessTokenDto.accessToken.toString())
        .subscribe(
          (resp => {
            console.log(resp)
            certificate = this.genericDeserializer.deserializeJson(resp.result, PrincipalCertificateDto);
            this.callNotificationAlert("success", "Certificate Activated Successful!");
            const matchingCertificate = this.certificates.find(data => data.id === certificate.id);
            if (matchingCertificate) {
              matchingCertificate.entityState = certificate.entityState;
            }
            this.cdr.detectChanges();
          })
        )
    }
  }

  deactivateCertificate(certificate: PrincipalCertificateDto): void {
    certificate.entityState = EEntityLifeCycle.INACTIVE;
    if (this.accessTokenDto && this.accessTokenDto.accessToken) {
      this.principalCertificateService.updatePrincipalCertificateState(certificate, this.accessTokenDto.accessToken.toString())
        .subscribe(
          (resp => {
            console.log(resp)
            certificate = this.genericDeserializer.deserializeJson(resp.result, PrincipalCertificateDto);
            this.callNotificationAlert("success", "Certificate Deactivated Successful!");
            const matchingCertificate = this.certificates.find(data => data.id === certificate.id);
            if (matchingCertificate) {
              matchingCertificate.entityState = certificate.entityState;
            }
            this.cdr.detectChanges();
          })
        )
    }
  }

  callNotificationAlert(alertType: string, alertMessage: string): void {
    setTimeout(() => {
      this.alert.alertType = alertType;
      this.alert.message = alertMessage;
      this.alert.show();
    });
  }
}
