import { HttpClient, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { Stop } from '../entities/stop';
import { ConsumptionAndStopEntity } from '../fuel/entities/consumption-and-stop-entity';

@Injectable({
	providedIn: 'root',
})
export class StopRestApiService {
	private http = inject(HttpClient);

	getStop(vehicleId: number, stopId: number): Observable<Stop> {
		return this.http.get<Stop>(`${environment.apiUrl}/vehicle/${vehicleId}/stop/${stopId}`);
	}

	danglingStopsUrl = (vehicleId: number) => `${environment.apiUrl}/vehicle/${vehicleId}/stop/dangling`;

	getDanglingStop(vehicleId: number): Observable<Stop[]> {
		return this.http.get<Stop[]>(`${environment.apiUrl}/vehicle/${vehicleId}/stop/dangling`);
	}

	getAllStops(vehicleId: number): Observable<Stop[]> {
		return this.http.get<Stop[]>(`${environment.apiUrl}/vehicle/${vehicleId}/stop/all`);
	}

	saveStop(vehicleId: number, stop: Stop): Observable<Stop> {
		return this.http.post<Stop>(`${environment.apiUrl}/vehicle/${vehicleId}/stop`, stop);
	}

	updateStop(vehicleId: number, stopId: number, stop: Stop): Observable<Stop> {
		return this.http.put<Stop>(`${environment.apiUrl}/vehicle/${vehicleId}/stop/${stopId}`, stop);
	}

	updateStopAndConsumption(
		vehicleId: number,
		stopId: number,
		consumptionId: number,
		stopAndConsumption: ConsumptionAndStopEntity,
	): Observable<HttpResponse<never>> {
		return this.http.put<never>(
			`${environment.apiUrl}/vehicle/${vehicleId}/stop/${stopId}/with-consumption/${consumptionId}`,
			stopAndConsumption,
		);
	}
}
