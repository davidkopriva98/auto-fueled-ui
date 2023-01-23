import { TestBed } from '@angular/core/testing';

import { StopRestApiService } from './stop-rest-api.service';

describe('StopRestApiService', () => {
  let service: StopRestApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StopRestApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
