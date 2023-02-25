import { TestBed } from '@angular/core/testing';

import { SeverityRestApiService } from './severity-rest-api.service';

describe('SeverityRestApiService', () => {
  let service: SeverityRestApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SeverityRestApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
