import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDrivingDataComponent } from './edit-driving-data.component';

describe('EditDrivingDataComponent', () => {
  let component: EditDrivingDataComponent;
  let fixture: ComponentFixture<EditDrivingDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditDrivingDataComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditDrivingDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
