
/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { first, Observable, Subscription } from 'rxjs';
import { PrincipalDto } from 'src/app/common/dto/principal-dto';
import { AuthService } from '../../services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AccessTokenResponseDto } from 'src/app/common/dto/access-token-response-dto';

/**
 * The Class ForgotPasswordComponent.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.scss'
})
export class ForgotPasswordComponent {

  recoveryOption: string
  infoMessage: string
  errorMessage: string
  
  phoneNumber: string | undefined;
  usernameExist: boolean = false;

  isEmailVerificationSelected: boolean = true;

  @Input() principal: PrincipalDto | undefined;
  @Input() token: AccessTokenResponseDto | undefined;

  defaultAuth: any = {
    username: '',
    email: '',
    phoneNumber: ''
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
        Validators.compose([
          Validators.required,
          Validators.email
        ]),
      ],
      phoneNumber: [
        this.defaultAuth.phoneNumber,
        Validators.compose([
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(320),
        ]),
      ],
    });
  }


  submit() {
      this.hasError = false;

      if (this.recoveryOption === 'sms' && this.principal?.phoneNumber && this.token) {

        this.authService.getAndSendOtpViaSms(this.principal, this.token.accessToken.toString());
        this.infoMessage = "The verification code was sent to your phone number: " + this.principal?.phoneNumber;
        
      }
  
      if (this.recoveryOption === 'email' && this.principal?.emailAddress && this.token) {
        this.authService.getAndSendOtpViaEmail(this.principal, this.token.accessToken.toString());
        this.infoMessage = "The verification code was sent to your email address: " + this.principal?.emailAddress
      }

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
}
