import { TestBed } from '@angular/core/testing';

import { SavedRoutesApiService } from './saved-routes-api.service';

xdescribe('SavedRoutesApiService', () => {
	let service: SavedRoutesApiService;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(SavedRoutesApiService);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});
});
