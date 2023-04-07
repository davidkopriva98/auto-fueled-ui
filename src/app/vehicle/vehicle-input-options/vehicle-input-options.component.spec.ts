import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleInputOptionsComponent } from './vehicle-input-options.component';

describe('VehicleInputOptionsComponent', () => {
  let component: VehicleInputOptionsComponent;
  let fixture: ComponentFixture<VehicleInputOptionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VehicleInputOptionsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VehicleInputOptionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
