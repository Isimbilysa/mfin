import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EnhancedTypesenseCriteria, PaginatedDataResponse, SearchCriteria } from '@ifmis/ifmis-libs';
import { Observable } from 'rxjs';
import { AuthService } from 'src/app/modules/auth';
import { BaseService } from 'src/app/services/base.service';
import { environment } from 'src/environments/environment';
import { DepartmentDto } from '../model/department-dto';

const API_DEPARTMENTS_URL = `${environment.stockManagementApi}/stock/department`;
/**
 * @author Emmanuel SIBORUREMA
 * @version 1.0.0
 * @description This service handles all operations related to departments in the administrative module.
 */
@Injectable({
  providedIn: 'root'
})
export class DepartmentService extends BaseService {

  constructor(http: HttpClient, auth: AuthService) {
    super(http, auth);
  }
  search(criteria: SearchCriteria): Observable<PaginatedDataResponse<DepartmentDto>> {
    return this.http.post<PaginatedDataResponse<DepartmentDto>>(`${API_DEPARTMENTS_URL}/search/criteria`, criteria, this.httpOptions);
  }

  typesense(criteria: EnhancedTypesenseCriteria): Observable<PaginatedDataResponse<DepartmentDto>> {
    return this.http.post<PaginatedDataResponse<DepartmentDto>>(`${API_DEPARTMENTS_URL}/enhanced/search/criteria`, criteria, this.httpOptions);
  }
}
