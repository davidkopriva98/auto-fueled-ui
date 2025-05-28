import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AfLabelValueComponent } from './af-label-value.component';

describe('AfLabelValueComponent', () => {
  let component: AfLabelValueComponent;
  let fixture: ComponentFixture<AfLabelValueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AfLabelValueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AfLabelValueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
