import { TestBed } from '@angular/core/testing';

import { TripRestApiService } from './trip-rest-api.service';

describe('TripRestApiService', () => {
  let service: TripRestApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TripRestApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
