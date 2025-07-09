import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from 'src/app/modules/auth';
import { BaseService } from 'src/app/services/base.service';
import { StockItemUnitDto } from '../model/stock-item-unit-dto';
import { PaginatedDataResponse, ResponseModel, SearchCriteria, TypesenseCriteria } from '@ifmis/ifmis-libs';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { AssignCostCenterUnitRequestDto } from '../model/assign-cost-center-unit-request-dto';
import { StockItemUnitCostCenterDto } from '../model/stock-item-unit-cost-center-dto';

const API_STOCK_ITEMS_UNITS_URL = `${environment.stockManagementApi}/stock/itemunit`;
/**
 * @author Emmanuel SIBORUREMA
 * @version 1.0.0
 * @description This class serves as a
 */
@Injectable({
  providedIn: 'root'
})
export class StockItemUnitService extends BaseService {

  constructor(http: HttpClient, auth: AuthService) {
    super(http, auth);
  }

  search(criteria: SearchCriteria): Observable<PaginatedDataResponse<StockItemUnitDto>> {
    return this.http.post<PaginatedDataResponse<StockItemUnitDto>>(`${API_STOCK_ITEMS_UNITS_URL}/search`, criteria, this.httpOptions);
  }
  typesense(criteria: TypesenseCriteria): Observable<PaginatedDataResponse<StockItemUnitDto>> {
    return this.http.post<PaginatedDataResponse<StockItemUnitDto>>(`${API_STOCK_ITEMS_UNITS_URL}/typeSense`, criteria, this.httpOptions);
  }

  findAllByCostCenterCode(stockItemUnitCostCenter: StockItemUnitCostCenterDto): Observable<ResponseModel<Array<StockItemUnitCostCenterDto>>> {
    return this.http.post<ResponseModel<Array<StockItemUnitCostCenterDto>>>(`${API_STOCK_ITEMS_UNITS_URL}/findAllByCostCenterCode`, stockItemUnitCostCenter, this.httpOptions);
  }
  assignCostCenterUnits(assignCostUnitRequestDto: AssignCostCenterUnitRequestDto): Observable<ResponseModel<any>> {
    return this.http.post<ResponseModel<any>>(`${API_STOCK_ITEMS_UNITS_URL}/assignCostCenterItemUnits`, assignCostUnitRequestDto, this.httpOptions);
  }

  createItemUnit(stockItemUnit: StockItemUnitDto): Observable<ResponseModel<any>> {
    return this.http.post<ResponseModel<any>>(`${API_STOCK_ITEMS_UNITS_URL}/createItemUnit`, stockItemUnit, this.httpOptions);
  }
  updateItemUnit(stockItemUnit: StockItemUnitDto): Observable<ResponseModel<any>> {
    return this.http.post<ResponseModel<any>>(`${API_STOCK_ITEMS_UNITS_URL}/updateItemUnit`, stockItemUnit, this.httpOptions);
  }
}
