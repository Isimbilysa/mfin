import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewHelperComponent } from './view-helper.component';

describe('ViewHelperComponent', () => {
  let component: ViewHelperComponent;
  let fixture: ComponentFixture<ViewHelperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewHelperComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewHelperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
