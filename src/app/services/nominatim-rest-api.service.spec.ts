import { TestBed } from '@angular/core/testing';

import { NominatimRestApiService } from './nominatim-rest-api.service';

describe('NominatimRestApiService', () => {
  let service: NominatimRestApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NominatimRestApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
