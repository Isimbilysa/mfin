import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BinCardsComponent } from './bin-cards.component';

describe('BinCardsComponent', () => {
  let component: BinCardsComponent;
  let fixture: ComponentFixture<BinCardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BinCardsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BinCardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
