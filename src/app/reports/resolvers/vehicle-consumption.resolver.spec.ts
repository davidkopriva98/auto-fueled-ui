import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { vehicleConsumptionResolver } from './vehicle-consumption.resolver';
import { ConsumptionBareBone } from '../../entities/consumption-bare-bone';

describe('vehicleConsumptionResolver', () => {
	const executeResolver: ResolveFn<ConsumptionBareBone[]> = (...resolverParameters) =>
		TestBed.runInInjectionContext(() => vehicleConsumptionResolver(...resolverParameters));

	beforeEach(() => {
		TestBed.configureTestingModule({});
	});

	it('should be created', () => {
		expect(executeResolver).toBeTruthy();
	});
});
