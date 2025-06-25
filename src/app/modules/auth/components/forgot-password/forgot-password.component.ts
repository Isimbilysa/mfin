
/********************************************************************************
 * Copyright MINECOFIN 2024
 *
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import {ChangeDetectorRef, Component, Input, ViewChild} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { first, Observable, Subscription } from 'rxjs';
import {Modal} from "bootstrap";
import {PrincipalDto} from "../../../../common/dto/principal-dto";
import {AccessTokenResponseDto} from "../../../../common/dto/access-token-response-dto";
import {AuthService} from "../../services/auth.service";
import {ActivatedRoute, Router} from "@angular/router";
import {IUIAlert} from "../../../../common/utils/alerts/i-ui-alert";
import {AlertComponent} from "../../../../shared/components/alert/alert.component";

/**
 * The Class ForgotPasswordComponent.
 *
 * @author Ndahigeze Yesse Jean Lini
 * @version 1.0
 */

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.scss'
})
export class ForgotPasswordComponent {

  recoveryOption: string= '';
  infoMessage: string
  errorMessage: string

  phoneNumber: string | undefined;
  usernameExist: boolean = false;

  @ViewChild('alert') alert!: AlertComponent;

  isEmailVerificationSelected: boolean = true;

  @Input() principal: PrincipalDto | undefined;
  @Input() token: AccessTokenResponseDto | undefined;

  defaultAuth: any = {
    username: '',
    email: '',
    phoneNumber: '',
    verificationOption:''
  };

  forgotPasswordForm: FormGroup;
  hasError: boolean;
  hasUsernameError: boolean;
  returnUrl: string;
  isLoading$: Observable<boolean>;

  // private fields
  private unsubscribe: Subscription[] = [];

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private fb: FormBuilder,
  ) {
    this.isLoading$ = this.authService.isLoading$;
  }

  ngOnInit(): void {
    this.initForm();
    // get return url from route parameters or default to '/'
    this.returnUrl =
      this.route.snapshot.queryParams['returnUrl'.toString()] || '/dashboard';
  }

  // convenience getter for easy access to form fields
  get f() {
    return this.forgotPasswordForm.controls;
  }

  initForm() {
    this.forgotPasswordForm = this.fb.group({
      username: [
        this.defaultAuth.username,
        Validators.compose([
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(320),
        ]),
      ],
      email: [
        this.defaultAuth.email,
        Validators.compose([]),
      ],
      phoneNumber: [
        this.defaultAuth.phoneNumber,
        Validators.compose([]),
      ],
      verificationOption:[
        this.defaultAuth.verificationOption,
        Validators.compose([
          Validators.required,
        ]),
      ]
    });
  }


  submit() {
        if(this){
          console.log(this.forgotPasswordForm.value);
          this.hasError = false;
        }
        console.log();

        const passwordRecoveryTriggerDto = {
          username: this.f.username.value,
          phoneNumber: this.f.phoneNumber?.value,
          email: this.f.email?.value,
          notificationChannel:this.f.verificationOption.value=== 'sms' ? 'SMS' : 'EMAIL'
        };
        let currentInstance=this;

        this.authService
        .triggerPasswordRecovery(passwordRecoveryTriggerDto)
        .pipe(first())
        .subscribe((response) => {
          if (response) {
              if (this.f.verificationOption.value == 'sms' ) {
                this.infoMessage = "The verification code was sent to your phone number: " + passwordRecoveryTriggerDto.phoneNumber;
              }
              if (this.f.verificationOption.value == 'email') {
                this.infoMessage = "The verification code was sent to your email address: " + passwordRecoveryTriggerDto.email;
              }
            this.forgotPasswordForm.reset();
            this.callNotificationAlert(IUIAlert.SUCCESS, this.infoMessage);
            this.hideResetPasswordModal()
            this.router.navigate(['/auth/login']);
          } else {
            this.hasError = true;
            if(this.f.verificationOption.value == 'sms' ){
              this.errorMessage="Username or Phone Number does not exist";
            }
            if(this.f.verificationOption.value == 'email' ){
              this.errorMessage="Username or Email does not exist";
            }

          }
        });

      // const loginSubscr = this.authService
      //   .login(this.f.username.value, this.f.password.value)
      //   .pipe(first())
      //   .subscribe((user) => {
      //     console.log("Final test: ", user)
      //     if (user) {
      //       // this.showModal(user.dto, user.token)
      //       // this.router.navigate([this.returnUrl]);
      //     } else {
      //       this.hasError = true;
      //     }
      //   });
      // this.unsubscribe.push(loginSubscr);
    }

    ngOnDestroy() {
      this.unsubscribe.forEach((sb) => sb.unsubscribe());
    }

    displayVerificationOptionInput(){
      if (this.recoveryOption === 'sms') {
        this.isEmailVerificationSelected = false;
      }

      if (this.recoveryOption === 'email') {
        this.isEmailVerificationSelected = true;
      }
    }



  hideResetPasswordModal() {
    const modal = document.getElementById('forgotPasswordModal');
    const modalBackdrop = document.getElementsByClassName('modal-backdrop')[0];
    if (modal) {
      const modalInstance = new Modal(modal);
      modal?.classList.remove('show');
      modal.style.display = 'none';
      modalInstance.hide();
      modalBackdrop.remove();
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
