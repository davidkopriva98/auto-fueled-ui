import { TestBed } from '@angular/core/testing';

import { CachePropertiesService } from './cache-properties.service';

xdescribe('CachePropertiesService', () => {
	let service: CachePropertiesService;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(CachePropertiesService);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});
});
