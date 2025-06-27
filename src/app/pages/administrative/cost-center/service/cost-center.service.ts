import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PaginatedDataResponse, SearchCriteria, TypesenseCriteria } from '@ifmis/ifmis-libs';
import { Observable } from 'rxjs';
import { AuthService } from 'src/app/modules/auth';
import { BaseService } from 'src/app/services/base.service';
import { environment } from 'src/environments/environment';
import { CostCenterDto } from '../model/cost-center-dto';

const API_DOMAIN_COST_CENTER_URL = `${environment.domainApi}/costcenters`;
/**
 * @author Emmanuel SIBORUREMA
 * @version 1.0.0
 * @description This class serves as a service for managing cost centers.
 */
@Injectable({
  providedIn: 'root'
})
export class CostCenterService extends BaseService {

  constructor(http: HttpClient, auth: AuthService) {
    super(http, auth);
  }

search(criteria:SearchCriteria):Observable<PaginatedDataResponse<CostCenterDto>>{
  return this.http.post<PaginatedDataResponse<CostCenterDto>>(`${API_DOMAIN_COST_CENTER_URL}/search`, criteria, this.httpOptions);
}
typesense(criteria: TypesenseCriteria): Observable<PaginatedDataResponse<CostCenterDto>> {
  return this.http.post<PaginatedDataResponse<CostCenterDto>>(`${API_DOMAIN_COST_CENTER_URL}/typesense`, criteria, this.httpOptions); 
}
}
