import { TestBed } from '@angular/core/testing';

import { PetrolStationsStateService } from './petrol-stations-state.service';

describe.skip('PetrolStationsStateService', () => {
	let service: PetrolStationsStateService;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(PetrolStationsStateService);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});
});
