import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StockBinCardsComponent } from './stock-bin-cards.component';

describe('StockBinCardsComponent', () => {
  let component: StockBinCardsComponent;
  let fixture: ComponentFixture<StockBinCardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockBinCardsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StockBinCardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
