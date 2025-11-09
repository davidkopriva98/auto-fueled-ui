import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

import { CostType } from '../entities/cost-type';
import { CostTypeRestApiService } from '../services/cost-type-rest-api.service';

export const costTypesResolver: ResolveFn<HttpResponse<CostType[]> | HttpErrorResponse> = () => {
	return inject(CostTypeRestApiService).getAllCostTypes();
};
