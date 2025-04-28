import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Response } from 'src/app/common/utils/response';
import { environment } from 'src/environments/environment';

// const API_DOMAIN_URL = `${environment.domainApi}`;
const API_AUTH_URL = `${environment.authServerApi}/services`;
@Injectable({
  providedIn: 'root'
})
export class SystemService {

  constructor(private http: HttpClient) { }

  getServiceByName(serviceName : String, token: string): Observable<Response> {
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      })
    };
    return this.http.get<Response>(`${API_AUTH_URL}/`+serviceName, httpOptions);
  }
}
