import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { consumptionResolver } from './consumption.resolver';

describe('consumptionResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) => 
      TestBed.runInInjectionContext(() => consumptionResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
