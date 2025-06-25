import { Component, inject, ViewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { SwalComponent } from '@sweetalert2/ngx-sweetalert2';
import { ConditionField, DropDownItem, EnhancedTypesenseCriteria, IFilterOperation, SearchCriteria, TypesenseCriteria, TypesenseField } from '@ifmis/ifmis-libs';
import { SweetAlertOptions } from 'sweetalert2';
import { AlertComponent } from '../alert/alert.component';
/**
 * The ViewHelper component
 * @author Emmanuel SIBORUREMA
 * @version 1.0
 */
@Component({
  selector: 'app-view-helper',
  standalone: true,
  imports: [],
  templateUrl: './view-helper.component.html',
  styleUrl: './view-helper.component.scss'
})
export class ViewHelperComponent {
  /**
   * The swal component
   */
  @ViewChild('noticeSwal')
  noticeSwal!: SwalComponent;

  swalOptions: SweetAlertOptions = {};
  /**
   * The notification component
   */
  @ViewChild('alert') alert!: AlertComponent;

  /**
   * The page size and page number of the pagination
   */
  totalSize: number = 0;
  activePage: number = 0;
  pageSize: number = 10;
  totalPages: number = 0;
  /**
   * The search criteria
   */
  criteria: SearchCriteria = { pageNum: this.activePage!, pageSize: this.pageSize!, operation: IFilterOperation.OR };
  /**
   * The typesense criteria
   */
  typesenseCriteria: TypesenseCriteria = new TypesenseCriteria();
  /**
   * The fields
   */
  fields: Array<TypesenseField> = [];
  /**
   * The enhance typesense criteria
   */
  enhanceTypesenseCriteria: EnhancedTypesenseCriteria = new EnhancedTypesenseCriteria();
  /**
   * The conditions fields
   */
  conditionFields: Array<ConditionField> = [];
  /**
   * The loading indicator
   */
  isLoading = false;
  /**
   * The search keyword
   */
  searchKeyWord: string = '';
  /**
   * The response message
   */
  responseMessage: string = '';
  /**
   * The gender options
   */
  genderOptions: DropDownItem[] = [
    { label: 'Male', value: 'MALE' },
    { label: 'Female', value: 'FEMALE' },
    { label: 'Unknown', value: 'UNKNOWN' }
  ];
  isPopupOpen = false;
  popupButtons = [
    { label: 'Save', action: 'save', styleClass: 'btn btn-primary' },
    { label: 'Cancel', action: 'cancel', styleClass: 'btn btn-secondary' },
  ];
  modalTitle: string = 'Institution';
  entityState: string = 'activate or deactivate';

  form: FormGroup;

  constructor() { }

  callNotificationAlert(alertType: string, alertMessage: string): void {
    setTimeout(() => {
      this.alert.alertType = alertType;
      this.alert.message = alertMessage;
      this.alert.show();
    });
  }

  getPaginatedData(list: Array<any>, page: number = 0): Array<any> {
    let start = page * this.pageSize;
    let end = start + this.pageSize;
    return list.slice(start, end);
  }
  openPopup() {
    this.isPopupOpen = true;
  }

  removeWhitespace(str: string): string {
    return str.replace(/\s+/g, '');
  }

  getUniqueItemsByKey<T>(items: T[], getKey: (item: T) => any, getUniqueItem: (item: T) => T): T[] {
    const uniqueItemsMap = new Map();
    items.forEach((item: T) => {
      const key = getKey(item);
      const uniqueItem = getUniqueItem(item);
      uniqueItemsMap.set(key, uniqueItem);
    });
    return Array.from(uniqueItemsMap.values());
  }

}
