import { TestBed } from '@angular/core/testing';

import { RoutesRestApiService } from './routes-rest-api.service';

xdescribe('RoutesRestApiService', () => {
	let service: RoutesRestApiService;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(RoutesRestApiService);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});
});
