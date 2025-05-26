import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepartmentStockComponent } from './department-stock.component';

describe('DepartmentStockComponent', () => {
  let component: DepartmentStockComponent;
  let fixture: ComponentFixture<DepartmentStockComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DepartmentStockComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DepartmentStockComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
