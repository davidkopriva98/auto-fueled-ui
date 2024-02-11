import { TestBed } from '@angular/core/testing';

import { RouteToDrivingLocationsService } from './route-to-driving-locations.service';

xdescribe('RouteToDrivingLocationsService', () => {
	let service: RouteToDrivingLocationsService;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(RouteToDrivingLocationsService);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});
});
