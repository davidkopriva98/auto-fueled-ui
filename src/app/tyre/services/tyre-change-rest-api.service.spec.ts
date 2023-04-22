import { TestBed } from '@angular/core/testing';

import { TyreChangeRestApiService } from './tyre-change-rest-api.service';

describe('TyreChangeRestApiService', () => {
  let service: TyreChangeRestApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TyreChangeRestApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
