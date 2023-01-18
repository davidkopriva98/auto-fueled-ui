import { TestBed } from '@angular/core/testing';

import { VehicleRestApiService } from './vehicle-rest-api.service';

describe('VehicleRestApiService', () => {
  let service: VehicleRestApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VehicleRestApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
