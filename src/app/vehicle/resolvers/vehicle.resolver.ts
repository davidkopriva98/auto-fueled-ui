import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

import { Vehicle } from '../../entities/vehicle';
import { VehicleRestApiService } from '../services/vehicle-rest-api.service';

export const vehicleResolver: ResolveFn<Vehicle> = (route) => {
	return inject(VehicleRestApiService).getVehicle(+route.paramMap.get('vehicleId')!);
};
