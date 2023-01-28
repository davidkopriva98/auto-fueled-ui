import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditPetrolStationComponent } from './edit-petrol-station.component';

describe('EditPetrolStationComponent', () => {
  let component: EditPetrolStationComponent;
  let fixture: ComponentFixture<EditPetrolStationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditPetrolStationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditPetrolStationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
