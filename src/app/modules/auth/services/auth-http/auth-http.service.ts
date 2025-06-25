import { Injectable } from '@angular/core';
import { catchError, first, Observable, tap, map, throwError } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../../../environments/environment';
import { LoginRequest } from 'src/app/common/dto/login-request';
import { EServiceName } from 'src/app/common/utils/eservice-name';
import { Response } from 'src/app/common/utils/response';
import { UserPrincipalDto } from 'src/app/common/dto/user-principal-dto';
import { PrincipalDto } from 'src/app/common/dto/principal-dto';
import { VerificationCodeDto } from 'src/app/common/dto/verification-code-dto';
import { GenericDeserializer } from 'src/app/common/utils/generic-deserializer';
import { PasswordResetDto } from 'src/app/common/dto/password-reset-dto';
import {GenerateOtpDto} from "../../../../common/dto/generate-otp-dto";
import { PasswordRecoveryTriggerDto } from 'src/app/common/dto/password-recovery-trigger-dto';
import { ResetPasswordDto } from 'src/app/common/dto/reset-password-dto';


const API_AUTH_URL = `${environment.authServerApi}/auth`;
const API_AUTH_USERS_URL = `${environment.authServerApi}/users`;

const DOMAIN_API_URL_PRINCIPAL = `${environment.domainApi}/principals`;

@Injectable({
  providedIn: 'root',
})
export class AuthHTTPService {

  private genericDeserializer: GenericDeserializer = new GenericDeserializer();

  constructor(private http: HttpClient) { }

  login(username: string, password: string): Observable<Response> {
    const loginRequest: LoginRequest = new LoginRequest();

    loginRequest.password = password;
    loginRequest.username = username;
    loginRequest.serviceName = EServiceName.STOCK_MANAGEMENT;
    // console.log("Login Request: ", loginRequest);
    return this.http.post<Response>(`${API_AUTH_URL}/login`, loginRequest);
  }

  checkUsernameExit(username: string): Observable<PrincipalDto> {
    return this.http.get<Response>(`${API_AUTH_USERS_URL}/username/${username}`).pipe(
      map(response => {
        // Deserialize the JSON result into a PrincipalDto object
        return this.genericDeserializer.deserializeJson(response.result, PrincipalDto);
      }),
      catchError(error => {
        // Handle the error and throw it for the caller to handle
        console.error('Error fetching principal:', error);
        return throwError(() => new Error('Failed to fetch principal'));
      })
    );
  }


  // Auth Service should check email => If email exists send link to the user and return true | If email doesn't exist return false
  forgotPassword(email: string): Observable<boolean> {
    return this.http.post<boolean>(`${API_AUTH_URL}/forgot-password`, {
      email,
    });
  }

  generateVerificationCodeWithEmail(dto: PrincipalDto, token: string): Observable<Response> {
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      })
    };
    return this.http.post<Response>(`${API_AUTH_USERS_URL}/generateVerificationCodeWithEmail`, dto);
  }

  triggerPasswordRecovery(dto:PasswordRecoveryTriggerDto){
    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      })
    };
    return this.http.post<Response>(`${API_AUTH_USERS_URL}/triggerPasswordRecovery`, dto , httpOptions);
  }

  recoverPasswordRecovery(dto: ResetPasswordDto, token: string|undefined): Observable<Response> {
    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      })
    };
    return this.http.post<Response>(`${API_AUTH_USERS_URL}/recoverUserPassword`, dto , httpOptions);
  }

  generateVerificationCodeWithSMS(principal: PrincipalDto, token: string): Observable<Response> {
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      })
    };
    return this.http.post<Response>(`${API_AUTH_USERS_URL}/generateVerificationCodeWithSMS`, principal, httpOptions);
  }

  submitVerificationCode(verification: VerificationCodeDto, token: string): Observable<Response> {
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      })
    };
    return this.http.post<Response>(`${API_AUTH_USERS_URL}/submitVerificationCode`, verification, httpOptions);
  }


  generateOtp(dto: GenerateOtpDto, token:string):Observable<Response>{
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      })
    };
    console.log(`${API_AUTH_USERS_URL}/generateOtp`)
    return this.http.post<Response>(`${API_AUTH_USERS_URL}/generateOtp`, dto , httpOptions);
  }

  getUserByToken(token: String): Observable<UserPrincipalDto> {
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      })
    };
    return this.http.get<UserPrincipalDto>(`${API_AUTH_URL}/tokenValidation`, httpOptions);
  }

  getPrincipalDto(username: string, token: string): Observable<PrincipalDto> {
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      }),
    };

    return this.http.get<Response>(`${API_AUTH_USERS_URL}/username/${username}`, httpOptions).pipe(
      map(response => {
        // Deserialize the JSON result into a PrincipalDto object
        return this.genericDeserializer.deserializeJson(response.result, PrincipalDto);
      }),
      catchError(error => {
        // Handle the error and throw it for the caller to handle
        console.error('Error fetching principal:', error);
        return throwError(() => new Error('Failed to fetch principal'));
      })
    );
  }

  recoverUserPassword(passwordReset : PasswordResetDto, token: string) : Observable<Response>{
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      })
    };
    return this.http.post<Response>(`${API_AUTH_USERS_URL}/recoverUserPassword`,passwordReset, httpOptions);
  }

   getPrincipalFromLdap(username: string): Observable<Response> {
     const httpOptions = {
       headers: new HttpHeaders({
         'Content-Type': 'application/json',
       })
     };
     return this.http.get<Response>(`${DOMAIN_API_URL_PRINCIPAL}/${username}`, httpOptions);
   }

   createPrincipalFromLdpView(principal: PrincipalDto): Observable<Response> {
      const httpOptions = {
        headers: new HttpHeaders({
          'Content-Type': 'application/json',
        })
      };
      return this.http.post<Response>(`${API_AUTH_USERS_URL}/createEmployeePrincipalAccount`, principal, httpOptions);
   }

}
