import { TestBed } from '@angular/core/testing';

import { ConvertTypesService } from './convert-types.service';

describe('ConvertTypesService', () => {
  let service: ConvertTypesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConvertTypesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
