import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../../fuel/entities/trip';
import { environment } from '../../../environments/environment';

@Injectable({
	providedIn: 'root',
})
export class TripRestApiService {
	constructor(private http: HttpClient) {}

	getAllVehicleTrips(vehicleId: number): Observable<Trip[]> {
		return this.http.get<Trip[]>(`${environment.apiUrl}/vehicle/${vehicleId}/trip`);
	}

	getTrip(vehicleId: number, tripId: number): Observable<Trip> {
		return this.http.get<Trip>(`${environment.apiUrl}/vehicle/${vehicleId}/trip/${tripId}`);
	}

	deleteTrips(vehicleId: number, tripId: number): Observable<HttpResponse<object>> {
		return this.http.delete<object>(`${environment.apiUrl}/vehicle/${vehicleId}/trip/${tripId}`, {
			observe: 'response',
		});
	}

	createNewTrip(vehicleId: number, trip: Trip): Observable<Trip> {
		return this.http.post<Trip>(`${environment.apiUrl}/vehicle/${vehicleId}/trip`, trip);
	}

	editTrip(vehicleId: number, tripId: number, trip: Trip): Observable<Trip> {
		return this.http.put<Trip>(`${environment.apiUrl}/vehicle/${vehicleId}/trip/${tripId}`, trip);
	}
}
