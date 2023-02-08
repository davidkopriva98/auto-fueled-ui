import { TestBed } from '@angular/core/testing';

import { NearestFuelPricesRestApiService } from './nearest-fuel-prices-rest-api.service';

describe('GorivaRestApiService', () => {
	let service: NearestFuelPricesRestApiService;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(NearestFuelPricesRestApiService);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});
});
