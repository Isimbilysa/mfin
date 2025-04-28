import { Component, AfterViewInit, ViewChild, ElementRef, Output, EventEmitter, Input, HostListener } from '@angular/core';
import { of, fromEvent, Observable } from "rxjs";
import { debounceTime, map, distinctUntilChanged, switchMap, tap } from "rxjs/operators";

/**
 * The Class SearchableDropdownComponent.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

@Component({
  selector: 'app-searchable-dropdown',
  templateUrl: './searchable-dropdown.component.html',
  styleUrl: './searchable-dropdown.component.scss'
})
export class SearchableDropdownComponent {
  @ViewChild('itemSearchInput', { static: false }) itemSearchInput!: ElementRef;

  @Input() list: any[] = []; // List of objects (DTOs)
  @Input() displayField: string = 'name'; // Field to display if no format is provided
  @Input() displayFormat: string | null = null; // Custom format (e.g., "name-model")
  @Input() searchFields: string | string[] = 'name'; // 🔹 Dynamic search field(s)
  @Input() defaultValue: any = null; // Default selected value
  @Input() idField: string = 'id'; // Unique identifier field

  @Output() setValueEvent = new EventEmitter<any>(); // Emit selected object

  showSearches: boolean = false;
  isSearching: boolean = false;
  searchedItems: any[] = [];

  constructor() {}

  ngAfterViewInit() {
    this.initializeList();
    this.itemSearch();
  }

  /** Initialize default value */
  initializeList() {
    this.searchedItems = this.list;

    if (this.defaultValue) {
      const defaultItem = this.list.find(item => item[this.idField] === this.defaultValue[this.idField]);
      if (defaultItem) {
        this.itemSearchInput.nativeElement.value = this.formatDisplayValue(defaultItem);
        this.setValueEvent.emit(defaultItem);
      }
    }
  }

  /** Apply custom display format */
  formatDisplayValue(item: any): string {
    if (!item) return '';
    return this.displayFormat 
      ? this.displayFormat.split('-').map(field => item[field]).join(' - ') 
      : item[this.displayField];
  }

  /** 🔹 Filter the list based on the specified `searchFields` */
  getFilteredList(searchTerm: string): Observable<any[]> {
    return of(
      this.list.filter(item => this.matchesSearchTerm(item, searchTerm))
    );
  }

  /** 🔹 Check if an item matches the search term based on one or more fields */
  matchesSearchTerm(item: any, searchTerm: string): boolean {
    if (Array.isArray(this.searchFields)) {
      return this.searchFields.some(field => 
        item[field]?.toString().toLowerCase().includes(searchTerm.toLowerCase())
      );
    } else {
      return item[this.searchFields]?.toString().toLowerCase().includes(searchTerm.toLowerCase());
    }
  }

  itemSearch(): void {
    fromEvent(this.itemSearchInput.nativeElement, 'keyup')
      .pipe(
        map((event: any) => event.target.value.trim()),
        debounceTime(300),
        distinctUntilChanged(),
        tap(() => {
          this.isSearching = true;
          this.showSearches = true;
        }),
        switchMap((term) => term ? this.getFilteredList(term) : of(this.list)), 
        tap(() => (this.isSearching = false))
      )
      .subscribe(data => {
        this.searchedItems = data;
      });
  }

  /** When an item is selected */
  setSelectedItem(item: any): void {
    this.itemSearchInput.nativeElement.value = this.formatDisplayValue(item);
    this.setValueEvent.emit(item);
    this.showSearches = false;
  }

  /** Track items uniquely by `idField` */
  trackByFn(index: number, item: any): any {
    return item[this.idField] || index;
  }

  /** Close dropdown when clicking outside */
  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event): void {
    if (this.itemSearchInput && !this.itemSearchInput.nativeElement.contains(event.target)) {
      this.showSearches = false;
    }
  }
}
