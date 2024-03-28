import { TestBed } from '@angular/core/testing';

import { CostTypeRestApiService } from './cost-type-rest-api.service';

describe('CostTypeRestApiService', () => {
  let service: CostTypeRestApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CostTypeRestApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
