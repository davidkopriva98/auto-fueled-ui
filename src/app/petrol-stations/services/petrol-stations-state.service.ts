import { httpResource } from '@angular/common/http';
import { computed, inject, Injectable } from '@angular/core';

import { PetrolStation } from '../../entities/petrol-station';
import { PetrolStationRestApiService } from '../../services/petrol-station-rest-api.service';

@Injectable({
	providedIn: 'root',
})
export class PetrolStationsStateService {
	private petrolStationApi = inject(PetrolStationRestApiService);
	private readonly petrolStationsResource = httpResource<PetrolStation[]>(
		() => this.petrolStationApi.getAllPetrolStationsUrl,
	);
	readonly allPetrolStations = computed(() =>
		this.petrolStationsResource.hasValue() ? this.petrolStationsResource.value() : [],
	);
	readonly isLoading = this.petrolStationsResource.isLoading;
	readonly error = this.petrolStationsResource.error;

	refresh(): void {
		this.petrolStationsResource.reload();
	}
}
