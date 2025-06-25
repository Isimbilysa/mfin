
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

import { AuthService } from '../../services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AccessTokenResponseDto } from 'src/app/common/dto/access-token-response-dto';
import {IUIAlert} from "../../../../common/utils/alerts/i-ui-alert";

import {Modal} from "bootstrap";
import {AlertComponent} from "../../../../shared/components/alert/alert.component";

/**
 * The Class ForgotPasswordComponent.
 *
 * @author Ndahigeze Yesse Jean
 * @version 1.0
 */

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.scss'
})
export class ResetPasswordComponent{


  infoMessage: string
  errorMessage: string

  usernameExist: boolean = false;

  isEmailVerificationSelected: boolean = true;


  @Input() token: AccessTokenResponseDto | undefined;

  @ViewChild('alert') alert!: AlertComponent;

  defaultAuth: any = {
    oldPassword: '',
    confirmPassword: '',
    newPassword: '',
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
      oldPassword: [
        this.defaultAuth.oldPassword,
        Validators.compose([]),
      ],
      newPassword: [
        this.defaultAuth.newPassword,
        Validators.compose([
          Validators.required,
        ]),
      ],
      confirmPassword:[
        this.defaultAuth.confirmPassword,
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

    if(this.f.newPassword.value!==this.f.confirmPassword.value){
      this.forgotPasswordForm.controls['newPassword'].invalid
      this.forgotPasswordForm.controls['confirmPassword'].invalid
      this.errorMessage = "The new password and the confirm password do not match";
      this.hasError = true;
       console.log(this.forgotPasswordForm.value,"test");
      return;
    }

    console.log(this.forgotPasswordForm.value, 'Test');
    const resetPassword = {
      username: this.token?.username,
      oldPassword: this.f.oldPassword.value,
      confirmPassword: this.f.confirmPassword.value,
    };

    this.authService
      .recoverPasswordRecovery(resetPassword, this.token?.accessToken.toString())
      .pipe(first())
      .subscribe((response) => {

        if (response) {
          this.infoMessage = "The Password Is set successfully" ;
          this.errorMessage = "";
          this.hasError = false;
          this.forgotPasswordForm.reset();
          this.callNotificationAlert(IUIAlert.SUCCESS, this.infoMessage);
          this.hideResetPasswordModal()
          this.router.navigate(['/auth/login']);
        } else {
          this.hasError = true;
        }
      });
  }

  ngOnDestroy() {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }



  hideResetPasswordModal() {
    const modal = document.getElementById('resetPasswordModal');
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
