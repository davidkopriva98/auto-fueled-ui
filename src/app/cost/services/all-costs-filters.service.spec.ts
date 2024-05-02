import { TestBed } from '@angular/core/testing';

import { AllCostsFiltersService } from './all-costs-filters.service';

xdescribe('AllCostsFiltersService', () => {
	let service: AllCostsFiltersService;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(AllCostsFiltersService);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});
});
