import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemsUnitsCreateComponent } from './items-units-create.component';

describe('ItemsUnitsCreateComponent', () => {
  let component: ItemsUnitsCreateComponent;
  let fixture: ComponentFixture<ItemsUnitsCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemsUnitsCreateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ItemsUnitsCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
