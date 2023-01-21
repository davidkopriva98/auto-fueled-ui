import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkeletonVehicleCardComponent } from './skeleton-vehicle-card.component';

describe('SkeletonVehicleCardComponent', () => {
  let component: SkeletonVehicleCardComponent;
  let fixture: ComponentFixture<SkeletonVehicleCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SkeletonVehicleCardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SkeletonVehicleCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
