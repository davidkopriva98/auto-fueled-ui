import { TestBed } from '@angular/core/testing';

import { FuelRestApiService } from './fuel-rest-api.service';

describe('FuelRestApiService', () => {
  let service: FuelRestApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FuelRestApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
