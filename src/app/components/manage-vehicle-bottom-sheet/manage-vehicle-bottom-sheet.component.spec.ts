import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageVehicleBottomSheetComponent } from './manage-vehicle-bottom-sheet.component';

describe('VehicleBottomSheetComponent', () => {
  let component: ManageVehicleBottomSheetComponent;
  let fixture: ComponentFixture<ManageVehicleBottomSheetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManageVehicleBottomSheetComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageVehicleBottomSheetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
