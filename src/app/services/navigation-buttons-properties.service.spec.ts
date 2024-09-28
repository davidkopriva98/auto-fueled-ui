import { TestBed } from '@angular/core/testing';

import { NavigationButtonsPropertiesService } from './navigation-buttons-properties.service';

xdescribe('NavigationButtonsPropertiesService', () => {
	let service: NavigationButtonsPropertiesService;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(NavigationButtonsPropertiesService);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});
});
