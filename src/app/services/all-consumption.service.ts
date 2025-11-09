import { Injectable } from '@angular/core';

import { Consumption } from '../entities/consumption';

@Injectable({
	providedIn: 'root',
})
export class AllConsumptionService {
	consumptionScrollPosition = new Map<number, number>();
	consumptionPagePosition = new Map<number, number>();
	consumptions = new Map<number, Consumption[]>();
	consumptionsCount = new Map<number, number>();

	resetForVehicle(vehicleId: number, skipCount = false) {
		if (!skipCount) {
			this.consumptionsCount.delete(vehicleId);
		}
		this.consumptionPagePosition.delete(vehicleId);
		this.consumptions.delete(vehicleId);
		this.consumptionScrollPosition.delete(vehicleId);
	}
}
