import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StockRegistrationComponent } from './stock-registration.component';

describe('StockRegistrationComponent', () => {
  let component: StockRegistrationComponent;
  let fixture: ComponentFixture<StockRegistrationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockRegistrationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StockRegistrationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
