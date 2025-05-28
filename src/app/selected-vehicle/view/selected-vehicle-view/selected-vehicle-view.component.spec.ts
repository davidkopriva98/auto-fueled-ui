import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectedVehicleViewComponent } from './selected-vehicle-view.component';

describe('SelectedVehicleViewComponent', () => {
  let component: SelectedVehicleViewComponent;
  let fixture: ComponentFixture<SelectedVehicleViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectedVehicleViewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectedVehicleViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
