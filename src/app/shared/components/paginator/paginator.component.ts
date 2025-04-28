import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-paginator',
  templateUrl: './paginator.component.html',
  styleUrl: './paginator.component.scss'
})
export class PaginatorComponent {

  @Input() pageSize: number = 10; 
  @Input() activePage: number = 0;
  @Input() totalSize: number = 0;
  @Output() updatedActivePage = new EventEmitter<any>();
  totalPages : number = 0;
  constructor() {}

  ngOnInit(): void {
  }

  // changePage(event: any): void {
  //   this.updatedActivePage.emit(event.pageIndex);
  //   console.log("Information updated::: "+ this.updatedActivePage)
  // }

  changePage(next: boolean): void {
    if (next && (this.activePage + 1) * this.pageSize < this.totalSize) {
      this.activePage++;
      this.updatedActivePage.emit(this.activePage);
    } else if (!next && this.activePage > 0) {
      this.activePage--;
      this.updatedActivePage.emit(this.activePage);
    }
  }

  changePageToFirst(){
    this.updatedActivePage.emit(0);
  }

  changePageToLast(){
    this.updatedActivePage.emit(this.getTotalPages() - 1);
  }

  getRangeLabel(): string {
    const start = this.activePage * this.pageSize + 1;
    const end = Math.min((this.activePage + 1) * this.pageSize, this.totalSize);
    return `${start} – ${end} of ${this.totalSize}`;
  }

  getTotalPages(): number {
    const value = Math.ceil(this.totalSize / this.pageSize);
    return value != 0 ? value : 1;
  }
}
