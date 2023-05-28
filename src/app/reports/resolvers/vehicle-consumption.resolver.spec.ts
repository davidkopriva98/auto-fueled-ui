import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { vehicleConsumptionResolver } from './vehicle-consumption.resolver';

describe('vehicleConsumptionResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) => 
      TestBed.runInInjectionContext(() => vehicleConsumptionResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
