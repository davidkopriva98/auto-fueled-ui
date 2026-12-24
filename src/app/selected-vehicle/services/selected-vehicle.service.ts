import { computed, inject, Injectable, signal } from '@angular/core';

import { Vehicle } from '../../entities/vehicle';
import { VehiclesStateService } from '../../vehicle/services/vehicles-state.service';

@Injectable({
	providedIn: 'root',
})
export class SelectedVehicleService {
	private vehiclesStateService = inject(VehiclesStateService);
	readonly vehicleId = signal<number | null>(null);

	readonly vehicle = computed<Vehicle | undefined>(() => {
		const id = this.vehicleId();
		if (!id) return undefined;
		return this.vehiclesStateService.allVehicles().find((v) => v.id === id);
	});

	readonly isArchived = computed(() => this.vehicle()?.archived ?? false);
}
