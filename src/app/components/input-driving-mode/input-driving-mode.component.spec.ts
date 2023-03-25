import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputDrivingModeComponent } from './input-driving-mode.component';

describe('InputDrivingModeComponent', () => {
  let component: InputDrivingModeComponent;
  let fixture: ComponentFixture<InputDrivingModeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InputDrivingModeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InputDrivingModeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
