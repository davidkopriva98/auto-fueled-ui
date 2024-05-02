import { TestBed } from '@angular/core/testing';

import { CostRestApiService } from './cost-rest-api.service';

xdescribe('CostRestApiService', () => {
	let service: CostRestApiService;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(CostRestApiService);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});
});
