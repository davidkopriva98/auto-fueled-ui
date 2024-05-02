import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { costTypesResolver } from './cost-types.resolver';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { CostType } from '../entities/cost-type';

xdescribe('costTypesResolver', () => {
	const executeResolver: ResolveFn<HttpResponse<CostType[]> | HttpErrorResponse> = (...resolverParameters) =>
		TestBed.runInInjectionContext(() => costTypesResolver(...resolverParameters));

	beforeEach(() => {
		TestBed.configureTestingModule({});
	});

	it('should be created', () => {
		expect(executeResolver).toBeTruthy();
	});
});
