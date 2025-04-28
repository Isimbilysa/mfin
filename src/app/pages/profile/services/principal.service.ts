import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PasswordResetDto } from 'src/app/common/dto/password-reset-dto';
import { Response } from 'src/app/common/utils/response';
import { environment } from 'src/environments/environment';

const API_DOMAIN_URL = `${environment.domainApi}`;
@Injectable({
  providedIn: 'root'
})
export class PrincipalService {

  constructor(private http: HttpClient) { }

  getCostCentersByUsedId(userId : String, token: string): Observable<Response> {
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      })
    };
    return this.http.get<Response>(`${API_DOMAIN_URL}/principals/costCenters/`+userId, httpOptions);
  }

  getAllActiveFiscalYears(token: string): Observable<Response> {
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      })
    };
    return this.http.get<Response>(`${API_DOMAIN_URL}/fiscalYear/findAllActiveFiscalYears`, httpOptions);
  }
}
