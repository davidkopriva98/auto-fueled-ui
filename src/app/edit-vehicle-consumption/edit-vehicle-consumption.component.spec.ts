import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditVehicleConsumptionComponent } from './edit-vehicle-consumption.component';

describe('EditVehicleConsumptionComponent', () => {
  let component: EditVehicleConsumptionComponent;
  let fixture: ComponentFixture<EditVehicleConsumptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditVehicleConsumptionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditVehicleConsumptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
