import { TestBed } from '@angular/core/testing';

import { PetrolStationsResolver } from './petrol-stations.resolver';

describe('PetrolStationsResolver', () => {
  let resolver: PetrolStationsResolver;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    resolver = TestBed.inject(PetrolStationsResolver);
  });

  it('should be created', () => {
    expect(resolver).toBeTruthy();
  });
});
