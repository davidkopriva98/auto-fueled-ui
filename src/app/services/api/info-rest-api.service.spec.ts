import { TestBed } from '@angular/core/testing';

import { InfoRestApiService } from './info-rest-api.service';

describe('InfoRestApiService', () => {
  let service: InfoRestApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(InfoRestApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
