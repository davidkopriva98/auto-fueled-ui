import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

import { ConsumptionBareBone } from '../../entities/consumption-bare-bone';
import { ConsumptionRestApiService } from '../../services/consumption-rest-api.service';

export const vehicleConsumptionResolver: ResolveFn<ConsumptionBareBone[]> = (route) => {
	return inject(ConsumptionRestApiService).getAllBareBoneConsumptionsByVehicleId(+route.paramMap.get('vehicleId')!);
};
