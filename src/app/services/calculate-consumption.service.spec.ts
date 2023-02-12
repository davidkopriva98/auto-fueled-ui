import { TestBed } from '@angular/core/testing';

import { CalculateConsumptionService } from './calculate-consumption.service';

describe('CalculateConsumptionService', () => {
  let service: CalculateConsumptionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CalculateConsumptionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
