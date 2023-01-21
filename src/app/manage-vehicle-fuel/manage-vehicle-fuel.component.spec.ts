import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageVehicleFuelComponent } from './manage-vehicle-fuel.component';

describe('ManageVehicleFuelComponent', () => {
  let component: ManageVehicleFuelComponent;
  let fixture: ComponentFixture<ManageVehicleFuelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManageVehicleFuelComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageVehicleFuelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
