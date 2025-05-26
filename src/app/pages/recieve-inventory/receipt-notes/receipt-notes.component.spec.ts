import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReceiptNotesComponent } from './receipt-notes.component';

describe('ReceiptNotesComponent', () => {
  let component: ReceiptNotesComponent;
  let fixture: ComponentFixture<ReceiptNotesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReceiptNotesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReceiptNotesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
