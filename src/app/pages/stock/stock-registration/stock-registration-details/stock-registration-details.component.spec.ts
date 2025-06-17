import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StockRegistrationDetailsComponent } from './stock-registration-details.component';

describe('StockRegistrationDetailsComponent', () => {
  let component: StockRegistrationDetailsComponent;
  let fixture: ComponentFixture<StockRegistrationDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockRegistrationDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StockRegistrationDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
