import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { TyreRestApiService } from '../services/tyre-rest-api.service';
import { TyreResponse } from '../entities/tyre-response';

export const tyresResolver: ResolveFn<TyreResponse> = (route, state) => {
	return inject(TyreRestApiService).getTyres(+route.paramMap.get('vehicleId')!);
};
