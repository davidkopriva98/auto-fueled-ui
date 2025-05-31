import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Stop } from '../entities/stop';
import { environment } from '../../environments/environment';
import { ConsumptionAndStopEntity } from '../fuel/entities/consumption-and-stop-entity';

@Injectable({
	providedIn: 'root',
})
export class StopRestApiService {
	constructor(private http: HttpClient) {}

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
	): Observable<HttpResponse<any>> {
		return this.http.put<any>(
			`${environment.apiUrl}/vehicle/${vehicleId}/stop/${stopId}/with-consumption/${consumptionId}`,
			stopAndConsumption,
		);
	}
}
