import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { costTypesResolver } from './cost-types.resolver';

xdescribe('costTypesResolver', () => {
	const executeResolver: ResolveFn<boolean> = (...resolverParameters) =>
		TestBed.runInInjectionContext(() => costTypesResolver(...resolverParameters));

	beforeEach(() => {
		TestBed.configureTestingModule({});
	});

	it('should be created', () => {
		expect(executeResolver).toBeTruthy();
	});
});
