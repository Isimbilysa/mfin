import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AccessTokenResponseDto } from 'src/app/common/dto/access-token-response-dto';
import { AuthService } from 'src/app/modules/auth';

@Injectable({
  providedIn: 'root'
})
export class BaseService {

  accessTokenDto: AccessTokenResponseDto | undefined;

  httpOptions = {};

  constructor(public http: HttpClient, public auth: AuthService) {
    this.accessTokenDto = this.auth.currentUserAccessTokenValue;
    if (this.accessTokenDto && this.accessTokenDto.accessToken) {
      this.httpOptions = {
        headers: new HttpHeaders({
          'Authorization': `Bearer ${this.accessTokenDto.accessToken}`,
          'Content-Type': 'application/json',
        })
      };
    }
  }
}
