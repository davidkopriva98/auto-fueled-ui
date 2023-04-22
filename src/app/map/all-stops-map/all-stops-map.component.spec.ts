import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllStopsMapComponent } from './all-stops-map.component';

describe('AllStopsMapComponent', () => {
  let component: AllStopsMapComponent;
  let fixture: ComponentFixture<AllStopsMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AllStopsMapComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllStopsMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
