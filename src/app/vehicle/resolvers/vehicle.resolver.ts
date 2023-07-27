import { ResolveFn } from '@angular/router';
import { Vehicle } from '../../entities/vehicle';
import { inject } from '@angular/core';
import { VehicleRestApiService } from '../../services/vehicle-rest-api.service';

export const vehicleResolver: ResolveFn<Vehicle> = (route, state) => {
	return inject(VehicleRestApiService).getVehicle(+route.paramMap.get('vehicleId')!);
};
