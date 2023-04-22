import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputDrivingLocationComponent } from './input-driving-location.component';

describe('InputDrivingLocationComponent', () => {
  let component: InputDrivingLocationComponent;
  let fixture: ComponentFixture<InputDrivingLocationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InputDrivingLocationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InputDrivingLocationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
