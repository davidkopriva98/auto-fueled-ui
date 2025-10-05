import { ResolveFn } from '@angular/router';
import { PetrolStation } from '../../entities/petrol-station';
import { inject } from '@angular/core';
import { PetrolStationRestApiService } from '../../services/petrol-station-rest-api.service';
import { PetrolStationLogosHolderService } from '../services/petrol-station-logos-holder.service';

export const petrolStationsResolver: ResolveFn<PetrolStation[]> = (route, state) => {
	const psHolder = inject(PetrolStationLogosHolderService);
	console.warn(psHolder.getCount());
	console.warn(psHolder.getAll());
	if (psHolder.getCount() === 0) {
		return inject(PetrolStationRestApiService).getAllPetrolStations();
	}
	return [];
};
