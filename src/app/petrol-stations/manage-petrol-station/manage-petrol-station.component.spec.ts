import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManagePetrolStationComponent } from './manage-petrol-station.component';

describe('ManagePetrolStationComponent', () => {
  let component: ManagePetrolStationComponent;
  let fixture: ComponentFixture<ManagePetrolStationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManagePetrolStationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManagePetrolStationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
