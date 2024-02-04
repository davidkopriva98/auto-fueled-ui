import { Injectable } from '@angular/core';

@Injectable({
	providedIn: 'root',
})
export class RouteToDrivingLocationsService {
	motorwaySum = 0;
	ruralSum = 0;
	citySum = 0;

	reset(): void {
		this.motorwaySum = 0;
		this.ruralSum = 0;
		this.citySum = 0;
	}
}
