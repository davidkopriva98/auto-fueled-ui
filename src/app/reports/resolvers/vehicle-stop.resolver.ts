import { ResolveFn } from '@angular/router';
import { Stop } from '../../entities/stop';
import { inject } from '@angular/core';
import { StopRestApiService } from '../../services/stop-rest-api.service';

export const vehicleStopResolver: ResolveFn<Stop[]> = (route, state) => {
	return inject(StopRestApiService).getAllStops(+route.paramMap.get('vehicleId')!);
};
