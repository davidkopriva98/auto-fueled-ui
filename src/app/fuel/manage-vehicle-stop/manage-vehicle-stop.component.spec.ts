import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageVehicleStopComponent } from './manage-vehicle-stop.component';

describe('ManageVehicleStopComponent', () => {
  let component: ManageVehicleStopComponent;
  let fixture: ComponentFixture<ManageVehicleStopComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManageVehicleStopComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageVehicleStopComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
