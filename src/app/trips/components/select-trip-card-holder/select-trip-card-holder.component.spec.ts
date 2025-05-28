import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectTripCardHolderComponent } from './select-trip-card-holder.component';

describe('SelectTripCardHolderComponent', () => {
  let component: SelectTripCardHolderComponent;
  let fixture: ComponentFixture<SelectTripCardHolderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectTripCardHolderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectTripCardHolderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
