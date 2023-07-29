import { ResolveFn } from '@angular/router';
import { PetrolStation } from '../../entities/petrol-station';
import { inject } from '@angular/core';
import { PetrolStationRestApiService } from '../../services/petrol-station-rest-api.service';

export const petrolStationsResolver: ResolveFn<PetrolStation[]> = (route, state) => {
	return inject(PetrolStationRestApiService).getAllPetrolStations();
};
