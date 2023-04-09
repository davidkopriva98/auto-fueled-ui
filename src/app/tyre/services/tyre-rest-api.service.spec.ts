import { TestBed } from '@angular/core/testing';

import { TyreRestApiService } from './tyre-rest-api.service';

describe('TyreRestApiService', () => {
  let service: TyreRestApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TyreRestApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
