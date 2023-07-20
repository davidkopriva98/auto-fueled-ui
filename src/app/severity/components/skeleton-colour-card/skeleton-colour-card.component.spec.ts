import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkeletonColourCardComponent } from './skeleton-colour-card.component';

describe('SkeletonColourCardComponent', () => {
  let component: SkeletonColourCardComponent;
  let fixture: ComponentFixture<SkeletonColourCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [SkeletonColourCardComponent]
})
    .compileComponents();

    fixture = TestBed.createComponent(SkeletonColourCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
