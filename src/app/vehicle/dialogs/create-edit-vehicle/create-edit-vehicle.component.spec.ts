import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEditVehicleComponent } from './create-edit-vehicle.component';

describe('CreateEditVehicleComponent', () => {
  let component: CreateEditVehicleComponent;
  let fixture: ComponentFixture<CreateEditVehicleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateEditVehicleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateEditVehicleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
