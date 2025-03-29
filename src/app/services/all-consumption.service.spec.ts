import { TestBed } from '@angular/core/testing';

import { AllConsumptionService } from './all-consumption.service';

describe('ScrollPositionService', () => {
	let service: AllConsumptionService;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(AllConsumptionService);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});
});
