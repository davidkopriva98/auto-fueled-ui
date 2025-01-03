import { ResolveFn } from '@angular/router';
import { Consumption } from '../../entities/consumption';
import { inject } from '@angular/core';
import { ConsumptionRestApiService } from '../../services/consumption-rest-api.service';

export const consumptionResolver: ResolveFn<Consumption> = (route, state) => {
	return inject(ConsumptionRestApiService).getConsumptionById(
		+route.paramMap.get('vehicleId')!,
		+route.paramMap.get('consumptionId')!,
	);
};
