import { ChangeDetectorRef, Component } from '@angular/core';
import { Router } from '@angular/router';
import { IfmisActions, IfmisConstants, IfmisPipeConstants, TableAction, TableColumn } from '@ifmis/ifmis-libs';
import { ViewHelperComponent } from 'src/app/shared/components/helper/view-helper.component';
import { DepartmentService } from './service/department.service';
import { DepartmentDto } from './model/department-dto';
import { IUIAlert } from 'src/app/common/utils/alerts/i-ui-alert';
import { take } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
/**
 * @author Emmanuel SIBORUREMA
 * @version 1.0.0
 * @description This component handles the display and management of departments in the administrative module.
 * It extends the ViewHelperComponent to leverage common functionalities like loading states and notifications.
 */
@Component({
  selector: 'app-department',
  templateUrl: './department.component.html',
  styleUrl: './department.component.scss',
})
export class DepartmentComponent extends ViewHelperComponent {


  // Breadcrumb for the department page
  breadcrumbs = [
    { label: 'Dashboard', url: '/dashboard/' },
    { label: 'Departments', url: '/administrative/department' },
  ];
  columns: TableColumn[] = [
    { field: 'departmentNumber', header: 'Department Number' },
    { field: 'departmentName', header: 'Department Name' },
    { field: 'departmentHeaderUserId', header: 'Department Head' },
    { field: 'createdAt', header: 'Created Date', pipe: IfmisPipeConstants.DATE, pipeFormat: IfmisConstants.DATE_TIME_FORMAT },
  ];
  actions: TableAction[] = [
    { label: 'View details', icon: 'fa fa-eye', action: 'view details' },
  ];

  departments: DepartmentDto[] = [];

  constructor(private router: Router, private departmentService: DepartmentService, private cdr: ChangeDetectorRef) {
    super();
  }

  checkNotificationAlert(): void {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.responseMessage = navigation?.extras.state?.['success'];
      this.callNotificationAlert(IUIAlert.SUCCESS, this.responseMessage);
    }
  }
  ngOnInit(): void {
    this.loadDepartmentsData();
  }

  loadDepartmentsData(): void {
    this.isLoading = true;
    this.departmentService
      .search(this.criteria)
      .pipe(take(1))
      .subscribe({
        next: (response) => {
          this.departments = response.result.content;
          this.totalSize = response.result.totalElements;
          this.totalPages = response.result.totalPages;
        },
        complete: () => {
          this.isLoading = false;
          this.cdr.detectChanges();

        },

        error: (error: Error) => {
          this.callNotificationAlert(IUIAlert.DANGER, error.message);
          console.error('Error fetching departments', error);
        },
      });
  }
  searchFilter(event: Event): void {
    const searchKeyWord = (event.target as HTMLInputElement).value;
    this.searchKeyWord = searchKeyWord;
    this.fields = [
      { name: DepartmentDto.Fields.departmentNumber },
      { name: DepartmentDto.Fields.departmentName },
      { name: DepartmentDto.Fields.departmentHeaderUserId },
    ];

    this.typesenseCriteria = { fields: this.fields, value: this.searchKeyWord };

    this.typesenseSearchData();
  }

  handleOnActivePageChange(activePage: any): void {
    this.activePage = activePage;
    this.initSearchCriteria();
    this.loadDepartmentsData();
    this.cdr.detectChanges();
  }

  initSearchCriteria(): void {

    this.criteria = { pageNum: this.activePage!, pageSize: this.pageSize! };

  }

  typesenseSearchData(): void {
    this.isLoading = true;
    this.departmentService
      .typesense(this.enhanceTypesenseCriteria)
      .pipe(take(1))
      .subscribe({
        next: (response) => {
          this.departments = response.result.content;
          this.totalSize = response.result.totalElements;
          this.totalPages = response.result.totalPages;
        },
        complete: () => {
          this.isLoading = false;
          this.cdr.detectChanges();
        },
        error: (error: HttpErrorResponse) => {
          this.callNotificationAlert(IUIAlert.DANGER, error.error.message);
          console.error('Error fetching departments', error);
        },
      });
  }



  onActionClicked(event: { action: string, item: DepartmentDto }): void {
    switch (event.action) {
      case IfmisActions.EDIT:
        this.router.navigate(['/administrative/departments/create'], { state: { selectedRecord: event.item } });
        break;
      default:
        break;

    }
  }
  addNew(): void {
    this.router.navigate(['/administrative/departments/create']);
  }
}