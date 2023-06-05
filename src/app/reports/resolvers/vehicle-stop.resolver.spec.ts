import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { vehicleStopResolver } from './vehicle-stop.resolver';
import { Stop } from '../../entities/stop';

describe('vehicleStopResolver', () => {
	const executeResolver: ResolveFn<Stop[]> = (...resolverParameters) =>
		TestBed.runInInjectionContext(() => vehicleStopResolver(...resolverParameters));

	beforeEach(() => {
		TestBed.configureTestingModule({});
	});

	it('should be created', () => {
		expect(executeResolver).toBeTruthy();
	});
});
