import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AfSkeletonCardComponent } from './af-skeleton-card.component';

describe('AfSkeletonCardComponent', () => {
  let component: AfSkeletonCardComponent;
  let fixture: ComponentFixture<AfSkeletonCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AfSkeletonCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AfSkeletonCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
