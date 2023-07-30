import { ResolveFn } from '@angular/router';
import { Tyre } from '../entities/tyre';
import { inject } from '@angular/core';
import { TyreRestApiService } from '../services/tyre-rest-api.service';

export const tyresResolver: ResolveFn<Tyre[]> = (route, state) => {
	return inject(TyreRestApiService).getTyres(+route.paramMap.get('vehicleId')!);
};
