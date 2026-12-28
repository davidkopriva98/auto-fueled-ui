import { httpResource } from '@angular/common/http';
import { computed, inject, Injectable } from '@angular/core';

import { Vehicle } from '../../entities/vehicle';
import { VehicleRestApiService } from './vehicle-rest-api.service';

@Injectable({
	providedIn: 'root',
})
export class VehiclesStateService {
	readonly activeVehicles = computed(() => this.allVehicles().filter((v) => !v.archived));
	readonly archivedVehicles = computed(() => this.allVehicles().filter((v) => v.archived));
	private vehiclesApi = inject(VehicleRestApiService);
	private readonly vehiclesResource = httpResource<Vehicle[]>(() => this.vehiclesApi.getAllVehiclesUrl);
	readonly isLoading = this.vehiclesResource.isLoading;
	readonly error = this.vehiclesResource.error;
	readonly allVehicles = computed(() =>
		this.vehiclesResource.hasValue() ? this.vehiclesResource.value() : [],
	);

	refresh(): void {
		this.vehiclesResource.reload();
	}
}
