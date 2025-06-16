import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LegacyStockComponent } from './legacy-stock.component';

describe('LegacyStockComponent', () => {
  let component: LegacyStockComponent;
  let fixture: ComponentFixture<LegacyStockComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LegacyStockComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LegacyStockComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
