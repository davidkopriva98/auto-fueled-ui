import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DanglingStopsOverlayComponent } from './dangling-stops-overlay.component';

describe('DanglingStopsOverlayComponent', () => {
  let component: DanglingStopsOverlayComponent;
  let fixture: ComponentFixture<DanglingStopsOverlayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DanglingStopsOverlayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DanglingStopsOverlayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
