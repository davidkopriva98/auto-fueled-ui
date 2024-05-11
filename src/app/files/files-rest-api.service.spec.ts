import { TestBed } from '@angular/core/testing';

import { FilesRestApiService } from './files-rest-api.service';

xdescribe('FilesRestApiService', () => {
	let service: FilesRestApiService;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(FilesRestApiService);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});
});
