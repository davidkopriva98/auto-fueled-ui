import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEditTripComponent } from './create-edit-trip.component';

describe('CreateEditTripComponent', () => {
  let component: CreateEditTripComponent;
  let fixture: ComponentFixture<CreateEditTripComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateEditTripComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateEditTripComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
