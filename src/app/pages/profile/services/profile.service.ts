import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from 'src/app/modules/auth';
import { PrincipalDto } from 'src/app/common/dto/principal-dto';
import { Observable } from 'rxjs';
import { IfmisLibsModule, ResponseModel } from '@ifmis/ifmis-libs';
import { environment } from 'src/environments/environment';
import { SignDigitalCertificateDto } from 'src/app/common/dto/document/sign-digital-certificate-dto';
import { PrincipalCertificateDto } from 'src/app/common/dto/principal-certificate-dto';
import { BaseService } from './base.service';

const API_AUTH_USERS_URL = `${environment.authServerApi}/users`;
/**
 * Profile service
 * @author Emmanuel SIBORUREMA
 * @version 1.0
 */
@Injectable({
  providedIn: 'root'
})
export class ProfileService extends BaseService {

  constructor(http: HttpClient, auth: AuthService) {
    super(http, auth);
  }


  updateUserProfileImage(principal: PrincipalDto): Observable<ResponseModel<any>> {
    return this.http.post<ResponseModel<any>>(`${API_AUTH_USERS_URL}/updateUserProfileImage`, principal,this.httpOptions);
  }

  uploadUserSignatureImage(principal: PrincipalDto): Observable<ResponseModel<any>> {
    return this.http.post<ResponseModel<any>>(`${API_AUTH_USERS_URL}/uploadUserSignatureImage`, principal,this.httpOptions);
  }

  onSignDigitalCertificate(digitalCertDocument: SignDigitalCertificateDto): Observable<ResponseModel<SignDigitalCertificateDto>> {
    return this.http.post<ResponseModel<SignDigitalCertificateDto>>(`${API_AUTH_USERS_URL}/signDigitalCertificate`, digitalCertDocument, this.httpOptions);
  }
  saveUserCertificate(certificate: PrincipalCertificateDto): Observable<ResponseModel<any>> {
    return this.http.post<ResponseModel<any>>(`${API_AUTH_USERS_URL}/createUserCertificate`, certificate, this.httpOptions);
  }
  deleteUserCertificate(certificate: PrincipalCertificateDto): Observable<ResponseModel<any>> {
    return this.http.post<ResponseModel<any>>(`${API_AUTH_USERS_URL}/deleteUserCertificate`, certificate, this.httpOptions);
  }
  
}
