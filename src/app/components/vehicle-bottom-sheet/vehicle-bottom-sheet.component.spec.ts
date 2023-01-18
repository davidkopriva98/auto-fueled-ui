import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleBottomSheetComponent } from './vehicle-bottom-sheet.component';

describe('VehicleBottomSheetComponent', () => {
  let component: VehicleBottomSheetComponent;
  let fixture: ComponentFixture<VehicleBottomSheetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VehicleBottomSheetComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VehicleBottomSheetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
