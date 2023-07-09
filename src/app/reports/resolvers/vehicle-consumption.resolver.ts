import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { ConsumptionRestApiService } from '../../services/consumption-rest-api.service';
import { ConsumptionBareBone } from '../../entities/consumption-bare-bone';

export const vehicleConsumptionResolver: ResolveFn<ConsumptionBareBone[]> = (route, state) => {
	return inject(ConsumptionRestApiService).getAllBareBoneConsumptionsByVehicleId(+route.paramMap.get('vehicleId')!);
};
