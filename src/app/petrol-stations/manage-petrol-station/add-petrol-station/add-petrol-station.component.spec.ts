import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddPetrolStationComponent } from './add-petrol-station.component';

describe('AddPetrolStationComponent', () => {
  let component: AddPetrolStationComponent;
  let fixture: ComponentFixture<AddPetrolStationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddPetrolStationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddPetrolStationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
