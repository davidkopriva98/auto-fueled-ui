import { TestBed } from '@angular/core/testing';

import { MapRestApiService } from './map-rest-api.service';

xdescribe('MapRestApiService', () => {
	let service: MapRestApiService;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(MapRestApiService);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});
});
