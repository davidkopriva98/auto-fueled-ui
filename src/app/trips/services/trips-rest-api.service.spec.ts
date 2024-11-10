import { TestBed } from '@angular/core/testing';

import { TripsRestApiService } from './trips-rest-api.service';

xdescribe('SavedRoutesApiService', () => {
	let service: TripsRestApiService;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(TripsRestApiService);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});
});
