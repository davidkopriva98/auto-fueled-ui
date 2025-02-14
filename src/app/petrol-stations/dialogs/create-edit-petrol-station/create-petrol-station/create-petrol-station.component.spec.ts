import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatePetrolStationComponent } from './create-petrol-station.component';

describe('CreatePetrolStationComponent', () => {
  let component: CreatePetrolStationComponent;
  let fixture: ComponentFixture<CreatePetrolStationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreatePetrolStationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreatePetrolStationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
