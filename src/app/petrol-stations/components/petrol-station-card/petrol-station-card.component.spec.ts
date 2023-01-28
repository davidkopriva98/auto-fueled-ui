import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PetrolStationCardComponent } from './petrol-station-card.component';

describe('PetrolStationCardComponent', () => {
  let component: PetrolStationCardComponent;
  let fixture: ComponentFixture<PetrolStationCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PetrolStationCardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PetrolStationCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
