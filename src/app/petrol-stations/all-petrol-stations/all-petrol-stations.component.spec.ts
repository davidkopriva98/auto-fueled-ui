import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllPetrolStationsComponent } from './all-petrol-stations.component';

describe('AllPetrolStationsComponent', () => {
  let component: AllPetrolStationsComponent;
  let fixture: ComponentFixture<AllPetrolStationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AllPetrolStationsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllPetrolStationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
