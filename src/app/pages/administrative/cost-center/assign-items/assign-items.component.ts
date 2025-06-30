import { ChangeDetectorRef, Component } from '@angular/core';
import { SearchCriteria, TableColumn } from '@ifmis/ifmis-libs';
import { ViewHelperComponent } from 'src/app/shared/components/helper/view-helper.component';
import { StockItemUnitDto } from '../../item-units/model/stock-item-unit-dto';
import { StockItemUnitCostCenterDto } from '../../item-units/model/stock-item-unit-cost-center-dto';
import { AssignCostCenterUnitRequestDto } from '../../item-units/model/assign-cost-center-unit-request-dto';
import { Router } from '@angular/router';
import { StockItemUnitService } from '../../item-units/service/stock-item-unit.service';
import { take } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { IUIAlert } from 'src/app/common/utils/alerts/i-ui-alert';
import { CostCenterDto } from '../model/cost-center-dto';

@Component({
  selector: 'app-assign-items',
  templateUrl: './assign-items.component.html',
  styleUrl: './assign-items.component.scss'
})
export class AssignItemsComponent extends ViewHelperComponent {
  /**
  * The breadcrumbs links
  */
  breadcrumbs = [
    { label: 'Dashboard', url: '/' },
    { label: 'Administrative', url: '/administrative/cost-centers' },
    { label: 'Cost Centers', url: '/administrative/cost-centers' },
    { label: 'Cost Centers Item Units Assignment' }
  ];

  /**
     * The table columns
     */
  columns: TableColumn[] = [
    { header: 'Code', field: 'code' },
    { header: 'Name', field: 'name' },
  ];
  /**
   * The stock item unit dto
   */
  selectedRecord: CostCenterDto = new CostCenterDto();
  /**
   * The cost unit request dto
   */
  assignCostUnitRequestDto: AssignCostCenterUnitRequestDto = new AssignCostCenterUnitRequestDto();
  /**
   * The stockItemUnitCostCenter
   */
  stockItemUnitCostCenter = new StockItemUnitCostCenterDto();

  /**
   * The assigned items unit
   */
  assignedItemsUnit: StockItemUnitCostCenterDto[] = [];

  allUnits: StockItemUnitDto[] = [];
  costCenterUnits: StockItemUnitDto[] = [];
  availableUnits: StockItemUnitDto[] = [];
  paginatedAvailableUnits: StockItemUnitDto[] = [];
  assignedUnits: StockItemUnitDto[] = [];
  paginatedAssignedUnits: StockItemUnitDto[] = [];
  rightTableModel: StockItemUnitDto[] = [];
  // Pagination and search state
  assignedSearchTerm = '';
  assignedTotalSize: number = 0;
  assignedActivePage: number = 0;

  totalUnits: number = 0;

  loadingUnits: boolean = false;
  submitted: boolean = false;

  moved: boolean = false;
  unitCriteria: SearchCriteria = { pageNum: this.activePage!, pageSize: this.pageSize!, findAll: true };
  loadUnits: boolean = false;

  constructor(private cdr: ChangeDetectorRef, private router: Router, private stockItemUnitService: StockItemUnitService) {
    super();
    this.checkSelectedRecord();
  }
  checkSelectedRecord(): void {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.selectedRecord = navigation?.extras.state?.['selectedRecord'];
    } else {
      this.router.navigate(['/administrative/cost-centers']);
    }
  }
  ngOnInit(): void {
    this.loadStockItemUnitsData();
  }
  loadStockItemUnitsData(): void {
    this.loadUnits = true;
    this.stockItemUnitService
      .search(this.unitCriteria)
      .pipe(take(1))
      .subscribe({
        next: (response) => {
          this.allUnits = response.result.content;
          this.totalSize = response.result.totalElements;
        },
        complete: () => {
          this.loadUnits = false;
          this.loadCostCenterUnits();
          this.cdr.detectChanges();
        },

        error: (error: HttpErrorResponse) => {
          this.callNotificationAlert(IUIAlert.DANGER, error.message);
          console.error('Error fetching units', error);
        },
      });
  }
  loadCostCenterUnits(): void {
    if (this.selectedRecord.id) {
      this.stockItemUnitCostCenter.costCenterCode = this.selectedRecord.costCenterCode;
      this.isLoading = true;
      this.stockItemUnitService.findAllByCostCenterCode(this.stockItemUnitCostCenter)
        .pipe(take(1))
        .subscribe({
          next: (response) => {
            this.costCenterUnits = response.result.map(cu => cu.itemUnit);
            this.assignedTotalSize = this.costCenterUnits.length;
          },
          complete: () => {
            this.resetServices();
            this.isLoading = false;
            this.cdr.detectChanges();
          },
          error: (error: HttpErrorResponse) => {
            this.callNotificationAlert(IUIAlert.DANGER, error.error.message);
            console.error('Error fetching cost center units', error);
          },
        });
    }
  }
  resetServices(): void {
    if (this.selectedRecord.id) {

      this.assignedUnits = [];
      this.availableUnits = [];
      this.assignedUnits = [...this.costCenterUnits];
      this.rightTableModel = [...this.assignedUnits];
      this.assignedItemsUnit = this.assignedItemsUnit.concat(this.assignedUnits.map(u => ({ costCenterCode: this.selectedRecord.costCenterCode, itemUnit: u })));
      this.assignedTotalSize = this.assignedUnits.length;
      this.paginatedAssignedUnits = this.getPaginatedData(this.assignedUnits, this.assignedActivePage);

      this.availableUnits = this.allUnits.filter(p => !this.assignedUnits.map(a => a.code).includes(p.code));
      this.totalSize = this.availableUnits.length;
      this.paginatedAvailableUnits = this.getPaginatedData(this.availableUnits, this.activePage);

    } else {
      this.assignedUnits = [];
      this.paginatedAssignedUnits = [];
      this.paginatedAvailableUnits = [];
      this.availableUnits = [...this.allUnits];
    }
  }

  onItemUnitAssigned(unit: StockItemUnitDto): void {

    this.assignedUnits.push(unit);
    this.rightTableModel.push(unit);
    this.assignedItemsUnit.push({ itemUnit: unit, costCenterCode: this.selectedRecord.costCenterCode });

    this.paginatedAssignedUnits.push(unit);

    this.paginatedAvailableUnits = this.paginatedAvailableUnits.filter(u => u.id !== unit.id);

    this.availableUnits = this.availableUnits.filter(u => u.id !== unit.id);
    this.totalSize = this.availableUnits.length;
    this.assignedTotalSize = this.assignedUnits.length;

    this.moved = true;

    this.cdr.detectChanges();
  }

  onItemUnitRemoved(unit: StockItemUnitDto): void {

    this.assignedUnits = this.assignedUnits.filter(cu => !(cu.id === unit.id));
    this.rightTableModel = this.rightTableModel.filter(r => r.id !== unit.id);
    this.assignedItemsUnit = this.assignedItemsUnit.filter(cu => cu.itemUnit.id !== unit.id);

    this.availableUnits.push(unit);
    this.paginatedAvailableUnits.push(unit);

    this.paginatedAssignedUnits = this.paginatedAssignedUnits.filter(u => u.id !== unit.id);
    //update pagination size
    this.totalSize = this.availableUnits.length;
    this.assignedTotalSize = this.assignedUnits.length;

    this.moved = true;
    this.cdr.detectChanges();
  }

  onAllItemUnitsAssigned(): void {

    this.assignedUnits = [...this.assignedUnits, ...this.availableUnits];
    this.rightTableModel = [...this.rightTableModel, ...this.availableUnits];
    this.availableUnits.forEach(u => this.assignedItemsUnit.push({ itemUnit: u, costCenterCode: this.selectedRecord.costCenterCode }));

    this.availableUnits = [];
    this.paginatedAvailableUnits = [];
    this.totalSize = this.availableUnits.length;
    this.assignedTotalSize = this.assignedUnits.length;
    this.paginatedAssignedUnits = this.getPaginatedData(this.assignedUnits, this.assignedActivePage);

    this.moved = true;
    this.cdr.detectChanges();
  }

  onAllItemUnitsRemoved(): void {
    this.availableUnits = [...this.availableUnits, ...this.assignedUnits];
    this.assignedItemsUnit = []
    const remainCostCentersUnits = this.rightTableModel.filter(p => !this.assignedUnits.map(ap => ap.code).includes(p.code));
    remainCostCentersUnits.forEach(u => { this.assignedItemsUnit.push({ itemUnit: u, costCenterCode: this.selectedRecord.costCenterCode }) });
    this.rightTableModel = remainCostCentersUnits;
    this.totalSize = this.availableUnits.length;
    this.assignedTotalSize = remainCostCentersUnits.length;
    this.paginatedAvailableUnits = this.getPaginatedData(this.availableUnits, this.activePage);
    this.paginatedAssignedUnits = [];
    this.assignedUnits = [];
    this.moved = true;
    this.cdr.detectChanges();
  }


  onAvailableSearch(event: Event): void {
    const searchKeyWord = (event.target as HTMLInputElement).value;
    this.searchKeyWord = searchKeyWord.toLowerCase();

    if (this.searchKeyWord) {
      this.availableUnits = this.availableUnits.filter(s => s.code?.toLowerCase().includes(this.searchKeyWord) || s.name?.toLowerCase().includes(this.searchKeyWord));
      this.totalSize = this.availableUnits.length;
      this.paginatedAvailableUnits = this.getPaginatedData(this.availableUnits, this.activePage);
    } else {
      this.availableUnits = this.allUnits.filter(s => !this.assignedUnits.map(s => s.code).includes(s.code));
      this.totalSize = this.availableUnits.length;
      this.paginatedAvailableUnits = this.getPaginatedData(this.availableUnits, this.activePage);
    }
    this.cdr.detectChanges();
  }

  onAssignedSearch(event: Event): void {
    const searchKeyWord = (event.target as HTMLInputElement).value;
    this.assignedSearchTerm = searchKeyWord.toLowerCase();

    if (this.assignedSearchTerm) {
      this.assignedUnits = this.assignedUnits.filter(p => p.code?.toLowerCase().includes(this.assignedSearchTerm) || p.name?.toLowerCase().includes(this.assignedSearchTerm));
      this.assignedTotalSize = this.assignedUnits.length;
      this.paginatedAssignedUnits = this.getPaginatedData(this.assignedUnits, this.assignedActivePage);
    } else {
      this.assignedUnits = this.rightTableModel;
      this.assignedTotalSize = this.assignedUnits.length;
      this.paginatedAssignedUnits = this.getPaginatedData(this.assignedUnits, this.assignedActivePage);
    }
    this.cdr.detectChanges();
  }

  onAvailablePageChange(activePage: any): void {
    this.activePage = activePage;
    this.paginatedAvailableUnits = this.getPaginatedData(this.availableUnits, this.activePage);
    this.cdr.detectChanges();
  }

  onAssignedPageChange(activePage: any): void {
    this.assignedActivePage = activePage;
    this.paginatedAssignedUnits = this.getPaginatedData(this.assignedUnits, this.assignedActivePage);
    this.cdr.detectChanges();
  }

  onSubmit(): void {
    this.moved = false;
    this.submitted = true;

    this.assignCostUnitRequestDto = { unitCostCenters: this.assignedItemsUnit, costCenterCode: this.selectedRecord.costCenterCode };
    this.stockItemUnitService.assignCostCenterUnits(this.assignCostUnitRequestDto).pipe(take(1)).subscribe({
      next: (response) => {
        this.responseMessage = response.message;
      },
      complete: () => {
        this.submitted = false;
        this.router.navigate(['/administrative/cost-centers'], { state: { success: this.responseMessage } });
      },
      error: (error: HttpErrorResponse) => {
        this.submitted = false;
        this.moved = true;
        this.cdr.detectChanges();
        this.callNotificationAlert(IUIAlert.DANGER, error.error.message);
        console.error('Error assigning cost center units', error);
      },
    });

  }

  backToList(): void {
    this.router.navigate(['/administrative/cost-centers']);
  }
}
