import { Injectable } from '@angular/core';
import { roundTo } from 'round-to';

@Injectable({
	providedIn: 'root',
})
export class CalculateConsumptionService {
	calculate(trip: number, litres: number, roundToDec = 2): number {
		return roundTo((litres / trip) * 100, roundToDec);
	}
}
