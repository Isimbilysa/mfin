import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeliveryDocsComponent } from './delivery-docs.component';

describe('DeliveryDocsComponent', () => {
  let component: DeliveryDocsComponent;
  let fixture: ComponentFixture<DeliveryDocsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeliveryDocsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeliveryDocsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
