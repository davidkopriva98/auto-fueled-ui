import { TestBed } from '@angular/core/testing';

import { RouteCacheService } from './route-cache.service';

xdescribe('RouteCacheService', () => {
	let service: RouteCacheService;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(RouteCacheService);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});
});
