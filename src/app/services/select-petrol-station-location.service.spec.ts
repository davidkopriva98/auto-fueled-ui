import { TestBed } from '@angular/core/testing';

import { SelectPetrolStationLocationService } from './select-petrol-station-location.service';

xdescribe('SelectPetrolStationLocationService', () => {
	let service: SelectPetrolStationLocationService;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(SelectPetrolStationLocationService);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});
});
