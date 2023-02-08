import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectFuelPriceBottomSheetComponent } from './select-fuel-price-bottom-sheet.component';

describe('SelectFuelPriceBottomSheetComponent', () => {
  let component: SelectFuelPriceBottomSheetComponent;
  let fixture: ComponentFixture<SelectFuelPriceBottomSheetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SelectFuelPriceBottomSheetComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectFuelPriceBottomSheetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
