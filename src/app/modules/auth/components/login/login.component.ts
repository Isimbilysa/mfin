import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subscription, Observable } from 'rxjs';
import { first } from 'rxjs/operators';
import { AuthService, UserType } from '../../services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { PrincipalDto } from 'src/app/common/dto/principal-dto';
import { Modal } from 'bootstrap';
import { AccessTokenResponseDto } from 'src/app/common/dto/access-token-response-dto';
import { environment } from 'src/environments/environment';


/**
 * The Class LoginComponent.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit, OnDestroy {
  userEmail: string | undefined;
  phoneNumber: string | undefined;
  principal: PrincipalDto | undefined;
  token: AccessTokenResponseDto | undefined;
  usernameExist: boolean = false;
  username: string | undefined;

  serviceName: string = `${environment.applicationName}`

  defaultAuth: any = {
    username: '',
    password: '',
  };

  loginForm: FormGroup;
  hasError: boolean;
  hasUsernameError: boolean;
  returnUrl: string;
  isLoading$: Observable<boolean>;

  // private fields
  private unsubscribe: Subscription[] = []; // Read more: => https://brianflove.com/2016/12/11/anguar-2-unsubscribe-observables/

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.isLoading$ = this.authService.isLoading$;
    // redirect to home if already logged in
    if (this.authService.currentUserValue) {
      this.router.navigate(['/dashboard']);
    }
  }

  ngOnInit(): void {
    this.initForm();
    // get return url from route parameters or default to '/'
    this.returnUrl =
      this.route.snapshot.queryParams['returnUrl'.toString()] || '/dashboard';
  }

  // convenience getter for easy access to form fields
  get f() {
    return this.loginForm.controls;
  }

  initForm() {
    this.loginForm = this.fb.group({
      username: [
        this.defaultAuth.username,
        Validators.compose([
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(320),
        ]),
      ],
      password: [
        this.defaultAuth.password,
        Validators.compose([
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(100),
        ]),
      ],
    });
  }

  checkIfUserNameExist() {
    this.hasUsernameError = false;
    this.usernameExist = false;
    const usernameCheckingSubscr = this.authService
      .checkUsernameExist(this.f.username.value)
      .pipe(first())
      .subscribe((user) => {
        console.log("Value Found!!!: ", user)
        if (user) {
          this.usernameExist = true;
        } else {
          this.hasUsernameError = true;
        }
      });
    this.unsubscribe.push(usernameCheckingSubscr);
  }


  submit() {
    this.hasError = false;
    const loginSubscr = this.authService
      .login(this.f.username.value, this.f.password.value)
      .pipe(first())
      .subscribe((token) => {
        if (token) {
          let uName:any=this.f.username;
          if(token.resetPassword){
            this.showResetPasswordModal(token);
          }else{
            this.showModal((uName as string), token)
          }
          // this.router.navigate([this.returnUrl]);
        } else {
          this.hasError = true;
        }
      });
    this.unsubscribe.push(loginSubscr);
  }

  ngOnDestroy() {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }

  showModal(username:string, token: AccessTokenResponseDto | undefined) {
    const modal = document.getElementById('otpModal');
    if (modal) {
      this.username = username;
      this.token = token;
      const modalInstance = new Modal(modal);
      modalInstance.show();
    }
  }


  showResetPasswordModal(token: AccessTokenResponseDto | undefined) {
    const modal = document.getElementById('resetPasswordModal');
    if (modal) {
      this.token = token;
      const modalInstance = new Modal(modal);
      modalInstance.show();
    }
  }

  showSecurityTipModal() {
    const modal = document.getElementById('securityTipsModal');
    if (modal) {
      const modalInstance = new Modal(modal);
      modalInstance.show();
    }
  }

  showPasswordRecoveryTipModal() {
    const modal = document.getElementById('passwordRecoveryTipsModal');
    if (modal) {
      const modalInstance = new Modal(modal);
      modalInstance.show();
    }
  }

  showForgotPasswordModal() {
    const modal = document.getElementById('forgotPasswordModal');
    if (modal) {
      const modalInstance = new Modal(modal);
      modalInstance.show();
    }
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.loginForm.get(fieldName);
    return field ? (field.invalid && (field.dirty || field.touched)) : false;
  }
}
