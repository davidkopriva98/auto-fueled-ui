import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Stop } from '../entities/stop';
import { environment } from '../../environments/environment';

@Injectable({
	providedIn: 'root',
})
export class StopRestApiService {
	constructor(private http: HttpClient) {}

	getStop(vehicleId: number, stopId: number): Observable<Stop> {
		return this.http.get<Stop>(`${environment.apiUrl}/vehicle/${vehicleId}/stop/${stopId}`);
	}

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

	updateMultipleStops(vehicleId: number, consumptionId: number, ids: number[]): Observable<number> {
		return this.http.put<number>(
			`${environment.apiUrl}/vehicle/${vehicleId}/stop/connect/consumption/${consumptionId}`,
			{ stopIds: ids }
		);
	}
}
