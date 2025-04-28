import { ChangeDetectorRef, Component, Input, OnDestroy, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { AuthService, UserType } from '../../services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, Subscription , map} from 'rxjs';
import { PrincipalDto } from 'src/app/common/dto/principal-dto';
import { VerificationCodeDto } from 'src/app/common/dto/verification-code-dto';
import { AccessTokenResponseDto } from 'src/app/common/dto/access-token-response-dto';
import { Modal } from 'bootstrap';


/**
 * The Class OTPComponent.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

@Component({
  selector: 'app-otp',
  templateUrl: './otp.component.html',
  styleUrl: './otp.component.scss'
})


export class OTPComponent implements OnInit, OnDestroy {

  otp: string[] = ['', '', '', '', '', ''];
  otpOption: string
  allowedToContinue: boolean = false;
  returnUrl: string;
  infoMessage: string
  errorMessage: string
  isLoading$: Observable<boolean>;

  @Input() principal: PrincipalDto | undefined;
  @Input() token: AccessTokenResponseDto | undefined;
  private unsubscribe: Subscription[] = [];

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
  ) { 
    this.isLoading$ = this.authService.isLoading$;
  }

  ngOnInit(): void {
    this.returnUrl =
      this.route.snapshot.queryParams['returnUrl'.toString()] || '/dashboard';
  }

  onOtpSendSubmit(event: Event, myForm: NgForm) {
    if (myForm && myForm.invalid) {
      return;
    }


    if (this.otpOption === 'sms' && this.principal?.phoneNumber && this.token) {

      this.authService.getAndSendOtpViaSms(this.principal, this.token.accessToken.toString());
      this.infoMessage = "The verification code was sent to your phone number: " + this.principal?.phoneNumber
    }

    if (this.otpOption === 'email' && this.principal?.emailAddress && this.token) {
      this.authService.getAndSendOtpViaEmail(this.principal, this.token.accessToken.toString());
      this.infoMessage = "The verification code was sent to your email address: " + this.principal?.emailAddress
    }

    this.cdr.detectChanges;

  };


  onSubmit(event: Event, myForm: NgForm) {
    event.preventDefault(); // Prevent default form submission

    if (myForm && myForm.invalid) {
      return;
    }

    if (this.principal) {
      let verificationDto: VerificationCodeDto = new VerificationCodeDto();
      verificationDto.principalDto = this.principal;
      verificationDto.verificationCode = this.otp.join('');

      console.log('Submitted OTP:', verificationDto.verificationCode);

      if (!verificationDto.verificationCode || verificationDto.verificationCode.length !== 6) {
        console.error('Invalid OTP submitted');
        return;
      }

      if (this.token) {
        this.authService.submitVerificationCode(verificationDto, this.token)
        .pipe(
          map((resp : UserType) => {
            if(resp){
              const modal = document.getElementsByClassName('modal-backdrop');
              console.log(modal)
              if (modal) {
                const modalInstance = new Modal(modal[0]);
                // modal?.classList.remove('auth-container');
                modal[0]?.classList.remove('modal-backdrop');
                modalInstance.dispose();
                this.cdr.detectChanges
              }
              this.router.navigate([this.returnUrl]);
            }
          })
        )
        .subscribe();
        this.allowedToContinue = true;
      }
    }
  };

  moveToNextInput(event: any): void {
    const currentInput = event.target;
    const value = currentInput.value;

    // Update otp only if value is valid
    if (value && value.length === 1) {
      const index = Array.from(currentInput.parentNode.children).indexOf(currentInput);
      this.otp[index] = value;

      const nextInput = currentInput.nextElementSibling;
      if (nextInput && nextInput.tagName === 'INPUT') {
        nextInput.disabled = false;
        nextInput.focus();
      }
    }
    // console.log('Current OTP:', this.otp.join(''));
  }

  ngOnDestroy() {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }
}
