import { TestBed } from '@angular/core/testing';
import { VehiclesStateService } from './vehicles-state.service';

describe('VehiclesStateService', () => {
	let service: VehiclesStateService;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(VehiclesStateService);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});
});
