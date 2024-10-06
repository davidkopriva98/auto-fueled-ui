import { TestBed } from '@angular/core/testing';

import { NavBarPropertiesService } from './nav-bar-properties.service';

xdescribe('NavBarService', () => {
	let service: NavBarPropertiesService;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(NavBarPropertiesService);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});
});
