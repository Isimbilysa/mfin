import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StoresRequisitionCreateComponent } from './stores-requisition-create.component';

describe('StoresRequisitionCreateComponent', () => {
  let component: StoresRequisitionCreateComponent;
  let fixture: ComponentFixture<StoresRequisitionCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StoresRequisitionCreateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StoresRequisitionCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
