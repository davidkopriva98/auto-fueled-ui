import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../entities/trip';
import { environment } from '../../../environments/environment';

@Injectable({
	providedIn: 'root',
})
export class TripRestApiService {
	constructor(private http: HttpClient) {}

	getAllVehicleTrips(vehicleId: number): Observable<Trip[]> {
		return this.http.get<Trip[]>(`${environment.apiUrl}/vehicle/${vehicleId}/trip`);
	}

	deleteAllVehicleTrips(vehicleId: number): Observable<HttpResponse<unknown>> {
		return this.http.delete<unknown>(`${environment.apiUrl}/vehicle/${vehicleId}/trip`, { observe: 'response' });
	}

	createNewTrip(vehicleId: number, trip: Trip): Observable<Trip> {
		return this.http.post<Trip>(`${environment.apiUrl}/vehicle/${vehicleId}/trip`, trip);
	}
}
