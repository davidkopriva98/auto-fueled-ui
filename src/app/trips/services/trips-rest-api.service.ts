import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Trip } from '../entities/trip';

@Injectable({
	providedIn: 'root',
})
export class TripsRestApiService {
	getAllTripsUrl = `${environment.apiUrl}/trip`;
	getAllTripLocationsUrl = `${environment.apiUrl}/trip/locations`;
	private http = inject(HttpClient);

	getAllTrips(location?: string): Observable<HttpResponse<Trip[]>> {
		let params = new HttpParams();
		if (location && location.length > 0) {
			params = params.append('location', location);
		}
		return this.http.get<Trip[]>(`${environment.apiUrl}/trip`, { observe: 'response', params: params });
	}

	getAllTripLocations(): Observable<string[]> {
		return this.http.get<string[]>(`${environment.apiUrl}/trip/locations`);
	}

	getTrip(id: number): Observable<HttpResponse<Trip>> {
		return this.http.get<Trip>(`${environment.apiUrl}/trip/${id}`, { observe: 'response' });
	}

	createTrip(trip: Trip): Observable<HttpResponse<Trip>> {
		return this.http.post<Trip>(`${environment.apiUrl}/trip`, trip, { observe: 'response' });
	}

	createTemporaryTrip(vehicleId: number, trip: Trip): Observable<HttpResponse<object>> {
		return this.http.post<Trip>(`${environment.apiUrl}/trip/connect/${vehicleId}`, trip, { observe: 'response' });
	}

	deleteTrip(id: number): Observable<HttpResponse<object>> {
		return this.http.delete(`${environment.apiUrl}/trip/${id}`, { observe: 'response' });
	}

	unlinkTrip(tripId: number, vehicleId: number): Observable<HttpResponse<object>> {
		const params = new HttpParams().append('tripId', tripId).append('vehicleId', vehicleId);
		return this.http.get(`${environment.apiUrl}/trip/unlink`, { observe: 'response', params: params });
	}

	updateTrip(id: number, savedRoute: Trip): Observable<HttpResponse<Trip>> {
		return this.http.put<Trip>(`${environment.apiUrl}/trip/${id}`, savedRoute, { observe: 'response' });
	}
}
