import { TestBed } from '@angular/core/testing';

import { DefaultSortService } from './default-sort.service';

describe('DefaultSortService', () => {
  let service: DefaultSortService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DefaultSortService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
