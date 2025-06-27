import { ChangeDetectorRef, Component } from '@angular/core';
import { Router } from '@angular/router';
import { BreadCrumbItem, IFilterOperation, IfmisColumnTypes, TableAction, TableColumn } from '@ifmis/ifmis-libs';
import { ViewHelperComponent } from 'src/app/shared/components/helper/view-helper.component';
import { CostCenterDto } from './model/cost-center-dto';
import { CostCenterService } from './service/cost-center.service';
import { IUIAlert } from 'src/app/common/utils/alerts/i-ui-alert';
import { take } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
/**
 * @author Emmanuel SIBORUREMA
 * @version 1.0.0
 * @description This component represents the cost center management page.
 */
@Component({
  selector: 'app-cost-center',
  templateUrl: './cost-center.component.html',
  styleUrl: './cost-center.component.scss'
})
export class CostCenterComponent extends ViewHelperComponent {
  /**
   * The breadcrumbs for the cost center component.
   */
  breadcrumbs: BreadCrumbItem[] = [
    { label: 'Dashboard', url: '/' },
    { label: 'Administrative', url: '/administrative/cost-centers' },
    { label: 'Cost Centers' },
  ];

  columns: TableColumn[] = [
    { header: 'Code', field: 'costCenterCode', type: IfmisColumnTypes.TEXT },
    { header: 'Cost Center', field: 'costCenter', type: IfmisColumnTypes.TEXT},
  ];
  actions: TableAction[] = [
    { label: 'Items unit', icon: 'ki-duotone ki-burger-menu-6', action: 'units', iconColorClass: 'text-primary' }
  ];

  costCenters: CostCenterDto[] = [];

  constructor(private router: Router, private cdr: ChangeDetectorRef, private costCenterService: CostCenterService) {
    super();
    this.checkNotificationAlert();
  }

  checkNotificationAlert(): void {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.responseMessage = navigation?.extras.state?.['success'];
      this.callNotificationAlert(IUIAlert.SUCCESS, this.responseMessage);
    }
  }
  ngOnInit(): void {
    this.loadCostCentersData();
  }

  loadCostCentersData(): void {
    this.isLoading = true;
    this.costCenterService
      .search(this.criteria)
      .pipe(take(1))
      .subscribe({
        next: (response) => {
          this.costCenters = response.result.content;
          this.totalSize = response.result.totalElements;
          this.totalPages = response.result.totalPages;
        },
        complete: () => {
          this.isLoading = false;
          this.cdr.detectChanges();

        },

        error: (error: Error) => {
          this.callNotificationAlert(IUIAlert.DANGER, error.message);
          console.error('Error fetching units', error);
        },
      });
  }
  searchFilter(event: Event): void {
    const searchKeyWord = (event.target as HTMLInputElement).value;
    this.searchKeyWord = searchKeyWord;
    this.fields = [
      { name: CostCenterDto.Fields.costCenter },
      { name: CostCenterDto.Fields.costCenterCode },
    ];

    this.typesenseCriteria = { fields: this.fields, value: this.searchKeyWord };

    this.typesenseSearchData();
  }

  handleOnActivePageChange(activePage: any): void {
    this.activePage = activePage;
    this.initSearchCriteria();
    this.loadCostCentersData();
    this.cdr.detectChanges();
  }

  initSearchCriteria(): void {

    this.criteria = { pageNum: this.activePage!, pageSize: this.pageSize!, operation: IFilterOperation.OR };

  }

  typesenseSearchData(): void {
    this.isLoading = true;
    this.costCenterService
      .typesense(this.typesenseCriteria)
      .pipe(take(1))
      .subscribe({
        next: (response) => {
          this.costCenters = response.result.content;
          this.totalSize = response.result.totalElements;
          this.totalPages = response.result.totalPages;
        },
        complete: () => {
          this.isLoading = false;
          this.cdr.detectChanges();

        },

        error: (error: HttpErrorResponse) => {
          this.callNotificationAlert(IUIAlert.DANGER, error.error.message);
          console.error('Error fetching units', error);
        },
      });
  }



  onActionClicked(event: { action: string, item: CostCenterDto }): void {
    switch (event.action) {
      case "units":
        this.router.navigate(['/administrative/cost-centers/assign-items-units'], { state: { selectedRecord: event.item } });
        break;
      default:
        break;

    }
  }
  addNew(): void {
    this.router.navigate(['/administrative/cost-centers/addNew']);
  }
}
