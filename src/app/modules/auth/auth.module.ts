import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AuthRoutingModule } from './auth-routing.module';
import { LoginComponent } from './components/login/login.component';
import { LogoutComponent } from './components/logout/logout.component';
import { AuthComponent } from './auth.component';
import { TranslationModule } from '../i18n/translation.module';
import { OTPComponent } from './components/otp/otp.component';
import { SecurityTipsComponent } from './components/security-tips/security-tips.component';
import { PasswordRecoveryTipsComponent } from './components/password-recovery-tips/password-recovery-tips.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';
import { AlertModule } from 'src/app/shared/components/alert/alert.module';
@NgModule({
  declarations: [
    LoginComponent,
    ForgotPasswordComponent,
    LogoutComponent,
    AuthComponent,
    OTPComponent,
    SecurityTipsComponent,
    PasswordRecoveryTipsComponent,
    ResetPasswordComponent,
    // SignUpComponent
  ],
  imports: [
    CommonModule,
    TranslationModule,
    AuthRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    AlertModule
  ],
})
export class AuthModule {}
