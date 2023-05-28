import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { ConsumptionRestApiService } from '../../services/consumption-rest-api.service';
import { Consumption } from '../../entities/consumption';

export const vehicleConsumptionResolver: ResolveFn<Consumption[]> = (route, state) => {
	return inject(ConsumptionRestApiService).getAllConsumptionsByVehicleId(
		+route.paramMap.get('vehicleId')!,
		'ASCENDING'
	);
};
