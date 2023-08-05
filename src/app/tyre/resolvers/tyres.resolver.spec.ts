import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { tyresResolver } from './tyres.resolver';
import { TyreResponse } from '../entities/tyre-response';

describe('tyresResolver', () => {
	const executeResolver: ResolveFn<TyreResponse> = (...resolverParameters) =>
		TestBed.runInInjectionContext(() => tyresResolver(...resolverParameters));

	beforeEach(() => {
		TestBed.configureTestingModule({});
	});

	it('should be created', () => {
		expect(executeResolver).toBeTruthy();
	});
});
