import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PrincipalCertificateDto } from 'src/app/common/dto/principal-certificate-dto';
import { PrincipalDto } from 'src/app/common/dto/principal-dto';
import { Response } from 'src/app/common/utils/response';
import { environment } from 'src/environments/environment';

const API_AUTH_USERS_URL = `${environment.authServerApi}/users`;

@Injectable({
  providedIn: 'root'
})
export class PrincipalCertificateService {
  constructor(private http: HttpClient) { }

  getActivePrincipalCertificate(principal : PrincipalDto, token: string): Observable<Response> {
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      })
    };
    return this.http.post<Response>(`${API_AUTH_USERS_URL}/findActiveCertificateByPrincipal`, principal , httpOptions);
  }

  getPrincipalCertificates(principal : PrincipalDto, token: string): Observable<Response> {
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      })
    };
    return this.http.post<Response>(`${API_AUTH_USERS_URL}/findCertificatesByPrincipal`, principal , httpOptions);
  }

  updatePrincipalCertificateState(certificateDto : PrincipalCertificateDto , token: string) : Observable<Response>{
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      })
    };
    return this.http.post<Response>(`${API_AUTH_USERS_URL}/changePrincipalCertificateState`, certificateDto , httpOptions);
  }
}
