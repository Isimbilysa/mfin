import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BinCardCreateComponent } from './bin-card-create.component';

describe('BinCardCreateComponent', () => {
  let component: BinCardCreateComponent;
  let fixture: ComponentFixture<BinCardCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BinCardCreateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BinCardCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
