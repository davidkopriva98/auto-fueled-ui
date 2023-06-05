import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FuelPriceChartComponent } from './fuel-price-chart.component';

describe('FuelPriceChartComponent', () => {
  let component: FuelPriceChartComponent;
  let fixture: ComponentFixture<FuelPriceChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ FuelPriceChartComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FuelPriceChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
