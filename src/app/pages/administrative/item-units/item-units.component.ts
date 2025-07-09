import { ChangeDetectorRef, Component } from '@angular/core';
import { Router } from '@angular/router';
import { BreadCrumbItem, IFilterOperation, IfmisActions, IfmisColumnTypes, TableAction, TableColumn } from '@ifmis/ifmis-libs';
import { ViewHelperComponent } from 'src/app/shared/components/helper/view-helper.component';
import { StockItemUnitDto } from './model/stock-item-unit-dto';
import { StockItemUnitService } from './service/stock-item-unit.service';
import { IUIAlert } from 'src/app/common/utils/alerts/i-ui-alert';
import { take } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-item-units',
  templateUrl: './item-units.component.html',
  styleUrl: './item-units.component.scss'
})
export class ItemUnitsComponent  extends ViewHelperComponent {/**
   * The breadcrumbs for the cost center component.
   */
  breadcrumbs: BreadCrumbItem[] = [
    { label: 'Dashboard', url: '/' },
    { label: 'Administrative', url: '/administrative/item-units' },
    { label: 'Items Units' },
  ];

  columns: TableColumn[] = [
    { header: 'Code', field: 'code', type: IfmisColumnTypes.TEXT },
    { header: 'Name', field: 'name', type: IfmisColumnTypes.TEXT},
    { header: 'Description', field: 'description', type: IfmisColumnTypes.TEXT},
    { header: 'Item per unit', field: 'itemsPerUnit', type: IfmisColumnTypes.NUMBER},
    { header: 'Master Data', field: 'masterData', type: IfmisColumnTypes.BOOLEAN,getter: (item: StockItemUnitDto) => item.masterData ? 'Yes' : 'No' },
  ];
  actions: TableAction[] = [
    { label: 'Edit Unit', icon: 'ki-duotone ki-pencil', action: IfmisActions.EDIT, iconColorClass: 'text-primary' },
  ];

  units: StockItemUnitDto[] = [];

  constructor(private router: Router, private cdr: ChangeDetectorRef, private itemUnitService: StockItemUnitService) {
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
    this.loadItemUnitsData();
  }

  loadItemUnitsData(): void {
    this.isLoading = true;
    this.itemUnitService
      .search(this.criteria)
      .pipe(take(1))
      .subscribe({
        next: (response) => {
          this.units = response.result.content;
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
      { name: StockItemUnitDto.Fields.code },
      { name: StockItemUnitDto.Fields.name },
      { name: StockItemUnitDto.Fields.description },
      { name: StockItemUnitDto.Fields.itemsPerUnit }
    ];

    this.typesenseCriteria = { fields: this.fields, value: this.searchKeyWord };

    this.typesenseSearchData();
  }

  handleOnActivePageChange(activePage: any): void {
    this.activePage = activePage;
    this.initSearchCriteria();
    this.loadItemUnitsData();
    this.cdr.detectChanges();
  }

  initSearchCriteria(): void {

    this.criteria = { pageNum: this.activePage!, pageSize: this.pageSize!};

  }

  typesenseSearchData(): void {
    this.isLoading = true;
    this.itemUnitService
      .typesense(this.typesenseCriteria)
      .pipe(take(1))
      .subscribe({
        next: (response) => {
          this.units = response.result.content;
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



  onActionClicked(event: { action: string, item: StockItemUnitDto }): void {
    switch (event.action) {
      case  IfmisActions.EDIT:
        this.router.navigate(['/administrative/item-units/create'], { state: { selectedRecord: event.item } });
        break;
      default:
        break;

    }
  }
  addNew(): void {
    this.router.navigate(['/administrative/item-units/create']);
  }
}
