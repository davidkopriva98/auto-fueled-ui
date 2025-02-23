import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AfSkeletonGridCardsComponent } from './af-skeleton-grid-cards.component';

describe('AfSkeletonGridCardsComponent', () => {
  let component: AfSkeletonGridCardsComponent;
  let fixture: ComponentFixture<AfSkeletonGridCardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AfSkeletonGridCardsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AfSkeletonGridCardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
