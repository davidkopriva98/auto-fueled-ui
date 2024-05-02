import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { CostTypeRestApiService } from '../services/cost-type-rest-api.service';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { CostType } from '../entities/cost-type';

export const costTypesResolver: ResolveFn<HttpResponse<CostType[]> | HttpErrorResponse> = (route, state) => {
	return inject(CostTypeRestApiService).getAllCostTypes();
};
