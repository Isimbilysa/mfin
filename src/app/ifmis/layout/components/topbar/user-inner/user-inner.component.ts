import { AfterViewInit, ChangeDetectorRef, Component, HostBinding, OnDestroy, OnInit, Renderer2, TemplateRef, ViewChild } from '@angular/core';
import { BehaviorSubject, catchError, map, Observable, of, } from 'rxjs';
import { AuthService, UserType } from '../../../../../modules/auth';
import { NgForm, Validators } from '@angular/forms';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { AccessTokenResponseDto } from 'src/app/common/dto/access-token-response-dto';
import { GenericDeserializer } from 'src/app/common/utils/generic-deserializer';
import { FiscalYearView } from 'src/app/common/view/fiscal-year-view';
import { UserCostCenterView } from 'src/app/common/view/user-cost-center-view';
import { UserPreferenceDto } from 'src/app/common/dto/user-preference-dto';
import { ServiceDto } from 'src/app/common/dto/service-dto';
import { PrincipalDto } from 'src/app/common/dto/principal-dto';
import { AlertComponent } from 'src/app/shared/components/alert/alert.component';
import { SystemService } from '../../services/system.service';
import { Response } from 'src/app/common/utils/response';
import { environment } from 'src/environments/environment';
import { EPreferenceType } from 'src/app/common/utils/epreference-type';
import { PasswordResetDto } from 'src/app/common/dto/password-reset-dto';
import { PrincipalService } from 'src/app/pages/profile/services/principal.service';
import { ErrorExtractUtil } from 'src/app/common/utils/error-extract/error-extract-util';
import { IUIAlert } from 'src/app/common/utils/alerts/i-ui-alert';

@Component({
  selector: 'app-user-inner',
  templateUrl: './user-inner.component.html',

})
export class UserInnerComponent implements OnInit, AfterViewInit, OnDestroy {
  @HostBinding('class')
  class = `menu menu-sub menu-sub-dropdown menu-column menu-rounded menu-gray-600 menu-state-bg menu-state-primary fw-bold py-4 fs-6 w-275px`;
  @HostBinding('attr.data-ifmis-menu') dataKtMenu = 'true';

  user$: Observable<UserType>;
  accessTokenDto: AccessTokenResponseDto | undefined;
  private genericDeserializer: GenericDeserializer = new GenericDeserializer();

  @ViewChild('changePasswordFormModal')
  changePasswordFormModal: TemplateRef<any>;

  @ViewChild('userPreferenceFormModal')
  userPreferenceFormModal: TemplateRef<any>;

  @ViewChild('alert') alert!: AlertComponent;

  currentPasswordValue: string = '';
  newPasswordValue: string = '';
  confirmPasswordValue: string = '';

  budgetAgencyOptions: UserCostCenterView[] = [];

  fiscalYearOptions: FiscalYearView[] = [];

  selectedBudgetAgency: BehaviorSubject<UserCostCenterView | undefined>;
  selectedFiscalYear: BehaviorSubject<FiscalYearView | undefined>;

  paymentModeOptions = [];
  userType: UserType;

  currentPreferenceFY: FiscalYearView | undefined;
  currentPreferenceBA: UserCostCenterView | undefined;

  allowedToCreatePreferenceFY: boolean = false;
  allowedToCreatePreferenceBA: boolean = false;

  isLoading = false;

  serviceRecord: ServiceDto = new ServiceDto();

  userPreferences: UserPreferenceDto[] = [];

  currentUserPreferences: UserPreferenceDto[] | undefined = [];

  currentUser: PrincipalDto = new PrincipalDto();
  private errorExtractUtil: ErrorExtractUtil = new ErrorExtractUtil();

  constructor(
    private auth: AuthService,
    private renderer: Renderer2,
    private modalService: NgbModal,
    private cdr: ChangeDetectorRef,
    private systemService: SystemService,
    private principalService: PrincipalService
  ) {
  }

  ngOnInit(): void {

    this.currentPreferenceFY = this.auth.currentFiscalYearValue;
    this.currentPreferenceBA = this.auth.currentBudgetAgencyValue;
    this.currentUserPreferences = this.auth.currentUserPreferenceSubjectValue;

    this.user$ = this.auth.currentUserSubject.asObservable();
    this.accessTokenDto = this.auth.currentUserAccessTokenValue;

    this.userType = this.auth.currentUserValue;
    if (this.userType) {
      this.auth.getPrincipalUserById(this.userType.username.toString())
        .subscribe(resp => {
          if (resp) {
            // console.log(resp)
            this.currentUser = resp;
          }
        })
    }

    this.findService(environment.backendApplicationService).subscribe({
      next: (resp) => {
        // console.log(resp)
        this.serviceRecord = resp;
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.callNotificationAlert("danger", this.extractText(error.error));
        this.isLoading = false;
        this.cdr.detectChanges();
      },
    });


    if (this.auth.currentUserValue && this.auth.currentUserAccessTokenValue) {
      this.principalService.getCostCentersByUsedId(this.auth.currentUserValue?.username, this.auth.currentUserAccessTokenValue?.accessToken).subscribe(resp => {
        this.budgetAgencyOptions = this.genericDeserializer.deserializeJsonArray(resp.result, UserCostCenterView);
        this.cdr.detectChanges();
      });
    }

    if (this.auth.currentUserAccessTokenValue) {
      this.principalService.getAllActiveFiscalYears(this.auth.currentUserAccessTokenValue?.accessToken).subscribe(resp => {
        this.fiscalYearOptions = this.genericDeserializer.deserializeJsonArray(resp.result, FiscalYearView);
        this.fiscalYearOptions.sort((a, b) =>
          (b.name.toString() ?? '').localeCompare(a.name.toString() ?? '')
        );
        this.cdr.detectChanges();
      });
    }



    // if (this.auth.currentActiveFiscalYearValue)
    //   this.fiscalYearOptions = this.auth.currentActiveFiscalYearValue;



    this.cdr.detectChanges();
  }


  onFiscalYearSelect(event: any) {
    this.currentPreferenceFY = event
    this.cdr.detectChanges();
  }

  onBudgetAgencySelect(event: any) {
    this.currentPreferenceBA = event
    this.cdr.detectChanges();
  }

  updateUserPreference(event: Event, myForm: NgForm) {
    if (!this.currentPreferenceFY?.id) {
      this.callNotificationAlert("danger", "Preference Fiscal Year can not be null");
      this.cdr.detectChanges();
      return;
    } else {
      if (this.currentUserPreferences && this.currentUserPreferences.length > 0) {
        const preference = this.currentUserPreferences.find(data => data.key === 'Fiscal Year');
        if (preference) {
          preference.value = this.currentPreferenceFY.name
          this.updateAndPersistUserPreference(preference);
        } else {
          this.allowedToCreatePreferenceFY = true;
        }
      } else {
        this.allowedToCreatePreferenceFY = true;
      }

      let preference: UserPreferenceDto | undefined = new UserPreferenceDto();
      preference.key = 'Fiscal Year';
      preference.principal = this.currentUser;
      preference.service = this.serviceRecord;
      preference.value = this.currentPreferenceFY.name
      preference.type = EPreferenceType.STRING;

      if (this.allowedToCreatePreferenceFY)
        this.createAndPersistUserPreference(preference);
    }

    if (!this.currentPreferenceBA?.id) {
      this.callNotificationAlert("danger", "Preference Budget Agency can not be null");
      this.cdr.detectChanges();
      return;
    } else {

      if (this.currentUserPreferences && this.currentUserPreferences.length > 0) {
        const preference = this.currentUserPreferences.find(data => data.key === 'Budget Agency');
        if (preference) {
          preference.value = this.currentPreferenceBA.costCenterCode + "-" + this.currentPreferenceBA.costCenter;
          this.updateAndPersistUserPreference(preference);
        } else {
          this.allowedToCreatePreferenceBA = true;
        }
      } else {
        this.allowedToCreatePreferenceBA = true;
      }

      const preference: UserPreferenceDto = new UserPreferenceDto();
      preference.key = 'Budget Agency';
      preference.principal = this.currentUser;
      preference.service = this.serviceRecord;
      preference.type = EPreferenceType.STRING;
      preference.value = this.currentPreferenceBA.costCenterCode + "-" + this.currentPreferenceBA.costCenter;

      if (this.allowedToCreatePreferenceBA)
        this.createAndPersistUserPreference(preference);

    }

    this.callNotificationAlert("success", "User Preference updated successful");
    this.cdr.detectChanges();
    window.location.reload();
  }

  createAndPersistUserPreference(preference: UserPreferenceDto) {
    this.auth.createUserPreference(preference)
      .subscribe({
        next: (resp) => {
          console.log(resp)
          console.log("created!", resp);
        },
        error: (error) => {
          console.log(error)
          this.callNotificationAlert("danger", this.extractText(error.error));
          this.isLoading = false;
        },
      });
  }

  updateAndPersistUserPreference(preference: UserPreferenceDto) {
    this.auth.updateUserPreference(preference)
      .subscribe({
        next: (resp) => {
          console.log(resp)
          console.log("updated!", resp);
        },
        error: (error) => {
          console.log(error)
          this.callNotificationAlert("danger", this.extractText(error.error));
          this.isLoading = false;
        },
      });
  }


  callNotificationAlert(alertType: string, alertMessage: string): void {
    setTimeout(() => {
      this.alert.alertType = alertType;
      this.alert.message = alertMessage;
      this.alert.show();
    });
  }

  ngOnDestroy() {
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

  modalConfig: NgbModalOptions = {
    modalDialogClass: 'modal-dialog modal-dialog-centered mw-650px',
  };


  private clickListener: () => void;

  ngAfterViewInit(): void {
    this.clickListener = this.renderer.listen(document, 'click', (event) => {
      const closestBtn = event.target.closest('.btn');
      if (closestBtn) {
        const { action, id } = closestBtn.dataset;
        switch (action) {
          case 'change-password':
            this.modalService.open(this.changePasswordFormModal, this.modalConfig);
            break;
          case 'user-preference':
            this.modalService.open(this.userPreferenceFormModal, this.modalConfig);
            break;
        }
      }
    });

  }

  logout() {
    this.auth.logout();
    document.location.reload();
  }

  onChangePassword(event: Event, myForm: NgForm): void {
    if (myForm && myForm.invalid) {
      return;
    }

    // validate the password
    if (this.newPasswordValue != this.confirmPasswordValue) {
      this.newPasswordValue = ""
      this.confirmPasswordValue = ""
      this.cdr.detectChanges();
      this.callNotificationAlert("danger", "Your new passwords and confirmation are different. Please try again.");
      return;
    } else {
      const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$%*#?&])[A-Za-z\d@$%*#?&]{8,}$/;
      if (this.confirmPasswordValue && !passwordPattern.test(this.confirmPasswordValue)) {
        this.newPasswordValue = ""
        this.confirmPasswordValue = ""
        this.cdr.detectChanges();
        this.callNotificationAlert("danger", "Your password does not meet the requirements for a strong password. Please try again.");
        return;
      }
    }

    const passwordReset: PasswordResetDto = new PasswordResetDto();
    passwordReset.principalDto = this.currentUser;
    passwordReset.oldPassword = this.currentPasswordValue;
    passwordReset.confirmPassword = this.confirmPasswordValue;

    this.auth.recoverUserPassword(passwordReset)
      .subscribe({
        next: (resp) => {
          console.log(resp)
          console.log("updated!", resp);
        },
        error: (error) => {
          console.log(error)
          this.callNotificationAlert("danger", this.extractText(error.error));
          this.isLoading = false;
        },
      });
    this.modalService.dismissAll();

    this.currentPasswordValue = ""
    this.newPasswordValue = ""
    this.confirmPasswordValue = ""
    this.cdr.detectChanges();

    this.callNotificationAlert("success", "Password Changed successfully! You will be required this new password at your next login  in the system! ");
  }

  private findService(servicePropertyName: string): Observable<ServiceDto> {
    if (this.accessTokenDto && this.accessTokenDto.accessToken) {
      return this.systemService
        .getServiceByName(servicePropertyName, this.accessTokenDto.accessToken.toString())
        .pipe(
          map((resp: Response) => this.genericDeserializer.deserializeJson(resp.result, ServiceDto))

        );
    } else {
      this.callNotificationAlert("danger", "Invalid Access token, contact administrator");
      throw new Error("Invalid Access token, contact administrator");
    }
  }
}
