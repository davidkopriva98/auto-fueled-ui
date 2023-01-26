import { TestBed } from '@angular/core/testing';

import { ConsumptionRestApiService } from './consumption-rest-api.service';

describe('ConsumptionRestApiService', () => {
	let service: ConsumptionRestApiService;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(ConsumptionRestApiService);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});
});
