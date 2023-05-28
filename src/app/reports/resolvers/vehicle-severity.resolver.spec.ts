import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { vehicleSeverityResolver } from './vehicle-severity.resolver';

describe('vehicleSeverityResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) => 
      TestBed.runInInjectionContext(() => vehicleSeverityResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
