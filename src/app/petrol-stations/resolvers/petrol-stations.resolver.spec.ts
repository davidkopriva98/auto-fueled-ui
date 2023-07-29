import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { petrolStationsResolver } from './petrol-stations.resolver';
import { PetrolStation } from '../../entities/petrol-station';

describe('petrolStationsResolver', () => {
	const executeResolver: ResolveFn<PetrolStation[]> = (...resolverParameters) =>
		TestBed.runInInjectionContext(() => petrolStationsResolver(...resolverParameters));

	beforeEach(() => {
		TestBed.configureTestingModule({});
	});

	it('should be created', () => {
		expect(executeResolver).toBeTruthy();
	});
});
