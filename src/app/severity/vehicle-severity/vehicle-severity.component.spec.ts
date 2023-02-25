import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleSeverityComponent } from './vehicle-severity.component';

describe('VehicleSeverityComponent', () => {
  let component: VehicleSeverityComponent;
  let fixture: ComponentFixture<VehicleSeverityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VehicleSeverityComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VehicleSeverityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
