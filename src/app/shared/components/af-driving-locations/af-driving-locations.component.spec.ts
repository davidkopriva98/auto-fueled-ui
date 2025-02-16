import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AfDrivingLocationsComponent } from './af-driving-locations.component';

describe('AfDrivingLocationsComponent', () => {
  let component: AfDrivingLocationsComponent;
  let fixture: ComponentFixture<AfDrivingLocationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AfDrivingLocationsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AfDrivingLocationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
