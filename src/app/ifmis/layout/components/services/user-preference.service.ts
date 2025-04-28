import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AccessTokenResponseDto } from 'src/app/common/dto/access-token-response-dto';
import { PrincipalDto } from 'src/app/common/dto/principal-dto';
import { ServiceDto } from 'src/app/common/dto/service-dto';
import { UserPreferenceDto } from 'src/app/common/dto/user-preference-dto';
import { Response } from 'src/app/common/utils/response';
import { environment } from 'src/environments/environment';

const API_AUTH_URL = `${environment.authServerApi}/usersPreferences`;

@Injectable({
  providedIn: 'root'
})
export class UserPreferenceService {

  accessTokenDto: AccessTokenResponseDto | undefined;
    httpOptions = {}
    constructor(
      private http: HttpClient,
    ) { }

  findByPrincipalAndService( principal: PrincipalDto , service : ServiceDto, token: string): Observable<Response> {
    const dto = new UserPreferenceDto();
    dto.principal = principal
    dto.service = service
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      })
    };
    return this.http.post<Response>(`${API_AUTH_URL}/findByPrincipalAndService`,dto, httpOptions);
  }

  createUserPreference( preference :UserPreferenceDto, token: string) : Observable<Response> {
    console.log("Preference TEST:: ",preference)
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      })
    };
    return this.http.post<Response>(`${API_AUTH_URL}/createUserPreference`,preference, httpOptions);
  }

  updateUserPreference( preference :UserPreferenceDto , token: string) : Observable<Response> {
    console.log("Preference UPDATE:: ",preference)
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      })
    };
    return this.http.post<Response>(`${API_AUTH_URL}/updateUserPreference`,preference, httpOptions);
  }

}
