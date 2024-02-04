import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoutingPointBottomSheetComponent } from './routing-point-bottom-sheet.component';

describe('RoutingPointBottomSheetComponent', () => {
  let component: RoutingPointBottomSheetComponent;
  let fixture: ComponentFixture<RoutingPointBottomSheetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoutingPointBottomSheetComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RoutingPointBottomSheetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
