import { TestBed } from '@angular/core/testing';

import { PetrolStationLogosHolderService } from './petrol-station-logos-holder.service';

xdescribe('PetrolStationsLogoHolderService', () => {
	let service: PetrolStationLogosHolderService;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(PetrolStationLogosHolderService);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});
});
