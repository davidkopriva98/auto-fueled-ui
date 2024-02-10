import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartRouteTypeSelectComponent } from './part-route-type-select.component';

describe('PartRouteTypeSelectComponent', () => {
  let component: PartRouteTypeSelectComponent;
  let fixture: ComponentFixture<PartRouteTypeSelectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PartRouteTypeSelectComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PartRouteTypeSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
