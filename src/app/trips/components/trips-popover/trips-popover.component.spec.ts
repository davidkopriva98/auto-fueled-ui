import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TripsPopoverComponent } from './trips-popover.component';

describe('TripsPopoverComponent', () => {
  let component: TripsPopoverComponent;
  let fixture: ComponentFixture<TripsPopoverComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TripsPopoverComponent]
    });
    fixture = TestBed.createComponent(TripsPopoverComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
