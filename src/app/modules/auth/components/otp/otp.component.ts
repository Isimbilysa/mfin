import { ChangeDetectorRef, Component, Input, OnDestroy, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Modal } from 'bootstrap';
import { Observable, Subscription, map } from 'rxjs';
import { AccessTokenResponseDto } from 'src/app/common/dto/access-token-response-dto';
import { VerificationCodeDto } from 'src/app/common/dto/verification-code-dto';
import { GenerateOtpDto } from "../../../../common/dto/generate-otp-dto";
import { AuthService, UserType } from '../../services/auth.service';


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
    console.log('onOtpSendSubmit--Tests');
    if (myForm && myForm.invalid) {
      return;
    }


    let dto = new GenerateOtpDto();
    dto.username = this.token?.username
    dto.notificationChannel = this.otpOption;
    console.log(dto)
    if (this.otpOption === 'SMS' && this.token) {

      this.authService.generateOtp(dto, this.token.accessToken.toString());
      this.infoMessage = "The verification code was sent to your phone number: " + this.token.phoneNumber
    }

    if (this.otpOption === 'EMAIL' && this.token) {
      this.authService.generateOtp(dto, this.token.accessToken.toString());
      this.infoMessage = "The verification code was sent to your Email: " + this.token.email
    }

    this.cdr.detectChanges;

  };



  onSubmit(event: Event, myForm: NgForm) {
    event.preventDefault(); // Prevent default form submission

    if (myForm && myForm.invalid) {
      return;
    }

    if (this.otp.length !== 0) {
      let verificationDto: VerificationCodeDto = new VerificationCodeDto();
      // verificationDto.principalDto = this.principal;
      verificationDto.verificationCode = this.otp.join('');

      if (!verificationDto.verificationCode || verificationDto.verificationCode.length !== 6) {
        console.error('Invalid OTP submitted');
        return;
      }

      if (this.token) {
        this.authService.submitVerificationCode(verificationDto, this.token)
          .pipe(
            map((resp: UserType) => {
              if (resp) {
                const modal = document.getElementsByClassName('modal-backdrop');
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

  handlePaste(event: ClipboardEvent): void {
    event.preventDefault();
    const pasteData = event.clipboardData?.getData('text') || '';
    const digits = pasteData.replace(/\D/g, '').slice(0, 6);

    if (digits.length > 0) {
      for (let i = 0; i < digits.length; i++) {
        this.otp[i] = digits[i];

        // Enable input fields
        const input = document.getElementById(`otp-${i}`) as HTMLInputElement;
        if (input) {
          input.disabled = false;
          input.value = digits[i];
        }
      }

      // Focus the next empty field if any
      const nextIndex = digits.length < 6 ? digits.length : 5;
      const nextInput = document.getElementById(`otp-${nextIndex}`) as HTMLInputElement;
      if (nextInput) {
        nextInput.focus();
      }
    }
  }


  ngOnDestroy() {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }
}
