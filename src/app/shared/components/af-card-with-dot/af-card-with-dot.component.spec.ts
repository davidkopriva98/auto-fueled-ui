import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AfCardWithDotComponent } from './af-card-with-dot.component';

describe('AfCardWithDotComponent', () => {
  let component: AfCardWithDotComponent;
  let fixture: ComponentFixture<AfCardWithDotComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AfCardWithDotComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AfCardWithDotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
