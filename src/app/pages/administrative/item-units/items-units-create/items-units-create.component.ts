import { ChangeDetectorRef, Component } from '@angular/core';
import { StockItemUnitDto } from '../model/stock-item-unit-dto';
import { ViewHelperComponent } from 'src/app/shared/components/helper/view-helper.component';
import { StockItemUnitService } from '../service/stock-item-unit.service';
import { Router } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';
import { DropDownItem } from '@ifmis/ifmis-libs';
import { HttpErrorResponse } from '@angular/common/http';
import { IUIAlert } from 'src/app/common/utils/alerts/i-ui-alert';
import { take } from 'rxjs';

@Component({
  selector: 'app-items-units-create',
  templateUrl: './items-units-create.component.html',
  styleUrl: './items-units-create.component.scss'
})
export class ItemsUnitsCreateComponent extends ViewHelperComponent {
  breadcrumbs = [
    { label: 'Dashboard', url: '/dashboard/' },
    { label: 'Item Units', url: '/administrative/item-units' },
    { label: 'Create Item Unit', url: '/administrative/item-units/create' },];

  isLoading: boolean = false;
  selectedRecord: StockItemUnitDto = new StockItemUnitDto();

  masterDataOptions: DropDownItem[] = [
    { label: 'Yes', value: true },
    { label: 'No', value: false },
  ];


  constructor(private cdr: ChangeDetectorRef, private stockItemUnitService: StockItemUnitService, private router: Router, private fb: FormBuilder) {
    super();

    this.checkSelectedRecord();

    this.form = this.fb.group({
      code: ['', [Validators.required]],
      name: ['', Validators.required],
      masterData: ['', Validators.required],
      description: ['', Validators.required],
      itemsPerUnit: ['', Validators.required],
    });
  }
  checkSelectedRecord(): void {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.selectedRecord = navigation?.extras.state?.['selectedRecord'];
    }
  }

  onBack() {
    this.router.navigate(['/administrative/item-units']);
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.form.get(fieldName);
    return field ? (field.invalid && (field.dirty || field.touched)) : false;
  }
  onSubmit(): void {

    if (!this.form.valid) {
      this.form.markAllAsTouched();
      return;
    }
    if (this.selectedRecord.id) {
      this.updateItemUnit();
    } else {
      this.createItemUnit();
    }
  }

  createItemUnit(): void {
    this.isLoading = true;

    this.stockItemUnitService.createItemUnit(this.selectedRecord).pipe(take(1)).subscribe({
      next: (response) => {
        this.responseMessage = response.message;
      },
      complete: () => {
        this.isLoading = false;
        this.router.navigate(['/administrative/item-units'], { state: { success: this.responseMessage } });
      },
      error: (error: HttpErrorResponse) => {
        this.isLoading = false;
        this.cdr.detectChanges();
        this.callNotificationAlert(IUIAlert.DANGER, error.error.message);
        console.error('Error creating item unit:', error);
      },
    });
  }

  updateItemUnit(): void {
    this.isLoading = true;

    this.stockItemUnitService.updateItemUnit(this.selectedRecord).pipe(take(1)).subscribe({
      next: (response) => {
        this.responseMessage = response.message;
      },
      complete: () => {
        this.isLoading = false;
        this.router.navigate(['/administrative/item-units'], { state: { success: this.responseMessage } });
      },
      error: (error: HttpErrorResponse) => {
        this.isLoading = false;
        this.cdr.detectChanges();
        this.callNotificationAlert(IUIAlert.DANGER, error.error.message);
        console.error('Error updating item unit:', error);
      },
    });
  }
}
