import { TestBed } from '@angular/core/testing';

import { CostImageService } from './cost-image.service';

xdescribe('CostImageService', () => {
	let service: CostImageService;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(CostImageService);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});
});
