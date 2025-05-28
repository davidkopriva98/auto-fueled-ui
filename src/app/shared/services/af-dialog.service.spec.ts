import { TestBed } from '@angular/core/testing';

import { AfDialogService } from './af-dialog.service';

describe('AfDialogService', () => {
  let service: AfDialogService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AfDialogService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
