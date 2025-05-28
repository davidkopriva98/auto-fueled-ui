import { TestBed } from '@angular/core/testing';

import { AfNavbarService } from './af-navbar.service';

describe('AfNavbarService', () => {
  let service: AfNavbarService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AfNavbarService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
