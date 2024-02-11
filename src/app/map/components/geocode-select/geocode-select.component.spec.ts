import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeocodeSelectComponent } from './geocode-select.component';

describe('GeocodeSelectComponent', () => {
  let component: GeocodeSelectComponent;
  let fixture: ComponentFixture<GeocodeSelectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GeocodeSelectComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(GeocodeSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
