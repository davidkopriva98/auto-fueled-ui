import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

import { TyreResponse } from '../entities/tyre-response';
import { TyreRestApiService } from '../services/tyre-rest-api.service';

export const tyresResolver: ResolveFn<TyreResponse> = (route) => {
	return inject(TyreRestApiService).getTyres(+route.paramMap.get('vehicleId')!);
};
