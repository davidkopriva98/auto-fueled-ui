import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEditPetrolStationComponent } from './create-edit-petrol-station.component';

describe('CreateEditPetrolStationComponent', () => {
  let component: CreateEditPetrolStationComponent;
  let fixture: ComponentFixture<CreateEditPetrolStationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateEditPetrolStationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateEditPetrolStationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
