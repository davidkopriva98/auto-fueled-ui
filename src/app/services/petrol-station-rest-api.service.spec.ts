import { TestBed } from '@angular/core/testing';

import { PetrolStationRestApiService } from './petrol-station-rest-api.service';

describe('PetrolStationRestApiService', () => {
  let service: PetrolStationRestApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PetrolStationRestApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
