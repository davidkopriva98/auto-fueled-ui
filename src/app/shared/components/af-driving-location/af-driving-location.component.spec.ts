import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AfDrivingLocationComponent } from './af-driving-location.component';

describe('AfDrivingLocationComponent', () => {
  let component: AfDrivingLocationComponent;
  let fixture: ComponentFixture<AfDrivingLocationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AfDrivingLocationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AfDrivingLocationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
